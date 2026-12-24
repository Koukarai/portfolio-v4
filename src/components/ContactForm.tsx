"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { budgetOptions, projectTypes, site, timelineOptions } from "@/data/content";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Kept in step with the caps enforced in app/api/contact/route.ts.
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

const ERROR_ID = "contact-form-error";

const EMPTY = {
  projectType: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  message: "",
  // Honeypot. Real users never see this, so a filled value means a bot.
  website: "",
};

type Brief = typeof EMPTY;
type Status = "idle" | "submitting" | "error";
/** Server errors belong to no field. */
type ErrorField = "name" | "email" | "message" | null;

/** Position of each question, then the screen after sending. */
const YOU = 3;
const DETAILS = 4;
const SENT = 5;

const big =
  "text-[clamp(2.75rem,12vw,5rem)] font-medium leading-[0.94] tracking-[-0.05em] outline-none lg:text-[min(5.9vw,14dvh)]";
const input =
  "w-full border-b border-border bg-transparent py-3 text-[clamp(1.5rem,3vw,2.75rem)] tracking-[-0.02em] outline-none transition-colors placeholder:text-muted focus:border-accent aria-invalid:border-danger";
const link =
  "w-fit underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

/** Forward flies through the question into the next; back does the reverse. */
const flight = {
  enter: (direction: number) => ({ z: direction * -900, opacity: 0 }),
  here: {
    z: 0,
    opacity: 1,
    transition: { duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] as const },
  },
  leave: (direction: number) => ({
    z: direction * 500,
    opacity: 0,
    transition: { duration: 0.28, ease: [0.5, 0, 0.9, 0.5] as const },
  }),
};

/**
 * One question. The screen changes without a page load, so each new one takes
 * focus: its first field if it has one, otherwise its heading.
 */
function Question({
  title,
  aside,
  first,
  children,
}: {
  title: ReactNode;
  aside?: ReactNode;
  /** The page's opening question, which mustn't take focus on arrival. */
  first: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const skipFocus = useRef(first);

  useEffect(() => {
    if (skipFocus.current) return;
    const target =
      ref.current?.querySelector<HTMLElement>("[data-first]") ??
      ref.current?.querySelector<HTMLElement>("h1");
    target?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div
      ref={ref}
      className="grid h-full content-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-[5vw]"
    >
      <div>
        <h1 tabIndex={-1} className={big}>
          {title}
        </h1>
        {aside}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Answers as large words. Picking one moves on, so they're buttons. */
function Answers({
  options,
  value,
  onPick,
}: {
  options: readonly string[];
  value: string;
  onPick: (value: string) => void;
}) {
  return (
    <ul className="group/answers">
      {options.map((option) => (
        <li key={option}>
          <button
            type="button"
            aria-pressed={value === option}
            // The second click of a double click would answer the next question.
            onClick={(e) => e.detail < 2 && onPick(option)}
            className={`w-full cursor-pointer py-[0.18em] text-left text-[clamp(1.75rem,7.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.035em] transition-[color,translate] duration-300 ease-out-expo hover:translate-x-4 hover:text-accent! lg:text-[min(3.9vw,8.4dvh)] ${
              value === option ? "text-accent" : "group-hover/answers:text-muted"
            }`}
          >
            {option}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Their first name, unless it's too long to sit in the headline. */
function firstName(name: string) {
  const first = name.split(/\s+/)[0]!;
  return first.length <= 14 ? first : "";
}

export default function ContactForm() {
  const [brief, setBrief] = useState<Brief>(EMPTY);
  /** What was sent, kept to read back once the form itself is cleared. */
  const [sent, setSent] = useState<Brief>(EMPTY);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  /** False until the visitor has moved, so arriving doesn't steal focus. */
  const [moved, setMoved] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<ErrorField>(null);

  const emailOk = EMAIL_PATTERN.test(brief.email.trim());
  const steps = [
    { label: "Project", answer: brief.projectType, done: !!brief.projectType },
    { label: "Budget", answer: brief.budget, done: !!brief.budget },
    { label: "Timing", answer: brief.timeline, done: !!brief.timeline },
    { label: "You", answer: brief.name.trim(), done: !!brief.name.trim() && emailOk },
    { label: "Details", answer: "", done: !!brief.message.trim() },
  ];

  function go(to: number) {
    setDirection(to < step ? -1 : 1);
    setMoved(true);
    setStep(to);
    setStatus("idle");
  }

  function pick(field: "projectType" | "budget" | "timeline") {
    return (value: string) => {
      setBrief((b) => ({ ...b, [field]: value }));
      go(step + 1);
    };
  }

  function fail(text: string, field: ErrorField = null) {
    setError(text);
    setErrorField(field);
    setStatus("error");
    if (field) document.getElementById(field)?.focus();
  }

  /** What every typed field needs: its value, and its error if it has one. */
  function field(name: "name" | "email" | "message") {
    const invalid = status === "error" && errorField === name;
    return {
      id: name,
      name,
      value: brief[name],
      onChange: (e: { target: { value: string } }) => {
        const { value } = e.target;
        setBrief((b) => ({ ...b, [name]: value }));
        if (invalid) setStatus("idle");
      },
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? ERROR_ID : undefined,
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    if (step === YOU) {
      if (!brief.name.trim()) return fail("Please add your name.", "name");
      if (!emailOk) return fail("Please enter a valid email address.", "email");
      return go(DETAILS);
    }
    if (step !== DETAILS) return;
    if (!brief.message.trim()) return fail("Please say a little about it.", "message");

    const trimmed = {
      name: brief.name.trim(),
      email: brief.email.trim(),
      message: brief.message.trim(),
    };
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...brief,
          ...trimmed,
        }),
      });
      const data = await res.json();
      if (!res.ok) return fail(data.error || "Something went wrong. Please try again.");

      setSent({ ...brief, ...trimmed });
      setBrief(EMPTY);
      go(SENT);
    } catch {
      fail("Something went wrong. Please try again.");
    }
  }

  /** Enter makes a new line in the message, so sending from the keys is ⌘/Ctrl. */
  function sendOnEnter(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit();
  }

  // Always in the DOM so a screen reader announces the change.
  const notice = (
    <div aria-live="polite" aria-atomic="true" className="mb-6 mt-3 min-h-7 text-lg">
      {status === "error" && (
        <p id={ERROR_ID} className="text-danger">
          {error}
        </p>
      )}
    </div>
  );

  const questions = [
    {
      title: (
        <>
          {site.contactLead}
          <br />
          <span className="text-accent">{site.contactHighlight}</span>
        </>
      ),
      aside: (
        <div className="mt-8 flex max-w-md flex-col gap-2 text-lg leading-relaxed text-foreground/80">
          <p className="mb-2">{site.contactBody}</p>
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          <a href={`tel:${site.phone}`} className={link}>
            {site.phone}
          </a>
        </div>
      ),
      body: (
        <Answers options={projectTypes} value={brief.projectType} onPick={pick("projectType")} />
      ),
    },
    {
      title: "What's the budget?",
      body: <Answers options={budgetOptions} value={brief.budget} onPick={pick("budget")} />,
    },
    {
      title: "When do you need it?",
      body: <Answers options={timelineOptions} value={brief.timeline} onPick={pick("timeline")} />,
    },
    {
      title: "Who do I reply to?",
      body: (
        <div>
          <div className="mb-10">
            <label htmlFor="name" className="text-lg text-muted">
              Name
            </label>
            <input
              {...field("name")}
              data-first
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH}
              placeholder="Your name"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="email" className="text-lg text-muted">
              Email
            </label>
            <input
              {...field("email")}
              type="email"
              autoComplete="email"
              maxLength={MAX_EMAIL_LENGTH}
              placeholder="you@example.com"
              className={input}
            />
          </div>
          {notice}
          <button type="submit" className="pill pill-solid w-fit">
            Next
          </button>
        </div>
      ),
    },
    {
      title: "What should it do?",
      body: (
        <div>
          <div>
            <label htmlFor="message" className="text-lg text-muted">
              About the project
            </label>
            <textarea
              {...field("message")}
              data-first
              onKeyDown={sendOnEnter}
              rows={3}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Who it's for, and anything you've already got"
              className={`${input} field-sizing-content max-h-[42dvh] min-h-[4.5em] resize-none text-[clamp(1.375rem,2.2vw,2rem)] leading-snug`}
            />
          </div>
          {notice}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="pill pill-solid w-fit disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "submitting" ? "Sending…" : "Send the brief"}
          </button>
        </div>
      ),
    },
    {
      title: (
        <span className="text-accent">
          {firstName(sent.name) ? `Got it, ${firstName(sent.name)}.` : "Got it."}
        </span>
      ),
      body: (
        <div>
          <p className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-snug tracking-[-0.02em]">
            Next, you&apos;ll hear from me with what I&apos;d build, what it costs and how long it
            takes. I&apos;ll write to <span className="break-words text-accent">{sent.email}</span>.
          </p>
          <dl className="mt-10 border-b border-border text-lg">
            {[
              ["Project", sent.projectType],
              ["Budget", sent.budget],
              ["Timing", sent.timeline],
            ].map(([label, answer]) => (
              <div key={label} className="grid grid-cols-[6rem_1fr] border-t border-border py-3">
                <dt className="text-muted">{label}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-lg leading-relaxed text-foreground/80">
            Wrong address, or something to add?{" "}
            <a href={`mailto:${site.email}`} className={link}>
              Email me
            </a>{" "}
            or{" "}
            <a href={`tel:${site.phone}`} className={link}>
              call
            </a>
            .
          </p>
          <Link href="/work" className="pill mt-8 min-h-11">
            See the work
          </Link>
        </div>
      ),
    },
  ];
  const question = questions[step]!;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex min-h-[calc(100dvh-5rem)] flex-col pb-8 pt-10 lg:pt-0"
    >
      <div className="grid flex-1 perspective-[1000px]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={flight}
            initial="enter"
            animate="here"
            exit="leave"
            className="min-w-0 [grid-area:1/1]"
          >
            <Question title={question.title} aside={question.aside} first={!moved}>
              {question.body}
            </Question>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The answers so far. Each one goes back to its question. */}
      {step !== SENT && (
        <nav aria-label="Your brief" className="pt-10">
          <ol className="grid grid-cols-5 gap-2 sm:gap-4">
            {steps.map(({ label, answer, done }, i) => (
              <li key={label} className="min-w-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  disabled={
                    i === step || status === "submitting" || !steps.slice(0, i).every((s) => s.done)
                  }
                  aria-current={i === step ? "step" : undefined}
                  className="group block min-h-11 w-full text-left enabled:cursor-pointer"
                >
                  <span
                    aria-hidden
                    className={`block h-0.5 origin-left transition-colors duration-500 ${
                      i === step ? "bg-foreground" : done ? "bg-accent" : "bg-border"
                    }`}
                  />
                  <span
                    className={`mt-3 block truncate text-sm transition-colors group-enabled:group-hover:text-accent sm:text-base ${
                      i === step || answer ? "text-foreground" : "text-muted"
                    }`}
                  >
                    {answer ? (
                      <>
                        <span className="sr-only">{label}: </span>
                        {answer}
                      </>
                    ) : (
                      label
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Honeypot. Positioned off-screen and hidden from assistive tech, so
          only an automated submitter will ever fill it in. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={brief.website}
          onChange={(e) => {
            const { value } = e.target;
            setBrief((b) => ({ ...b, website: value }));
          }}
        />
      </div>
    </form>
  );
}
