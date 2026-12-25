"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type FocusEvent, useRef } from "react";
import Cover from "@/components/Cover";
import Swipe from "@/components/Swipe";
import { about, projects, site, type Stop } from "@/data/content";

/**
 * Widths in vw, so the length of the track is known without measuring it: the
 * opening, one per stop in `about.timeline`, then the closing.
 */
const OPENING = 100;
const CLOSING = 100;

function stopWidth(stop: Stop) {
  // The text column and the gaps either side of it, then whatever is beside it.
  const beside = stop.turn ? 44 : (stop.projects?.length ?? 0) * 36.5;
  return 34 + (beside ? 5 + beside : 0) + 9;
}

const TRACK =
  OPENING + about.timeline.reduce((sum, stop) => sum + stopWidth(stop), 0) + CLOSING;

/** How much scrolling moves the track by one unit. Lower is quicker. */
const PACE = 0.7;

const width = (vw: number) => ({ "--w": `${vw}vw` }) as CSSProperties;

function Screens({ slugs }: { slugs: string[] }) {
  return slugs.map((slug, i) => {
    const project = projects.find((p) => p.slug === slug)!;
    return (
      <Link
        key={slug}
        href={`/work/${slug}`}
        className={`group block w-full reel:w-[min(34vw,64dvh)] ${i % 2 ? "reel:-mb-[9dvh]" : ""}`}
      >
        <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-surface transition-[scale] duration-500 ease-out-expo group-hover:scale-[1.02]">
          <Cover project={project} sizes="(min-width: 60rem) 34vw, 100vw" />
        </span>
        <span className="mt-3 block transition-colors group-hover:text-accent">
          {project.title}
        </span>
      </Link>
    );
  });
}

function TimelineStop({ stop }: { stop: Stop }) {
  return (
    <li
      style={width(stopWidth(stop))}
      className="relative max-[60rem]:flex max-[60rem]:w-[min(84%,26rem)] max-[60rem]:flex-col max-[60rem]:pr-4 reel:flex reel:h-full reel:w-(--w) reel:shrink-0 reel:items-end reel:gap-[5vw] reel:pb-40 reel:pr-[9vw]"
    >
      <div className="reel:w-[34vw] reel:shrink-0">
        {stop.year && (
          <p className="text-[clamp(5rem,26vw,9rem)] font-medium leading-[0.85] tracking-[-0.06em] tabular-nums reel:text-[min(14.5vw,30dvh)]">
            {stop.year}
          </p>
        )}
        <h2 className={`text-3xl font-medium leading-tight tracking-tight ${stop.year ? "mt-8" : ""}`}>
          {stop.title}
        </h2>
        <p className="mt-1 text-lg text-muted">{stop.where}</p>
        {stop.body && (
          <p className="mt-5 max-w-[56ch] leading-relaxed text-foreground/80">{stop.body}</p>
        )}
      </div>

      {stop.turn && (
        <p className="mt-10 max-w-[26em] text-2xl max-[60rem]:mt-6 max-[60rem]:text-xl reel:max-w-[19em] leading-[1.3] tracking-[-0.01em] reel:mt-0 reel:self-center reel:text-[min(2.3vw,4.2dvh)]">
          {stop.turn}
        </p>
      )}

      {stop.projects && (
        <div className="mt-8 flex flex-col gap-8 max-[60rem]:mt-6 max-[60rem]:flex-row max-[60rem]:gap-3 reel:mt-0 reel:flex-row reel:items-center reel:gap-[2.5vw] reel:self-center">
          <Screens slugs={stop.projects} />
        </div>
      )}

      {/* Where it sits on the line. */}
      <p className="mt-6 text-muted max-[60rem]:mt-auto max-[60rem]:pt-6 reel:absolute reel:bottom-9 reel:left-0 reel:mt-0">
        <span
          aria-hidden
          className="absolute -top-[2.6rem] left-0 hidden size-3 rounded-full bg-accent reel:block"
        />
        {stop.when}
      </p>
    </li>
  );
}

/**
 * "I came into tech sideways", so the page goes sideways: scrolling down moves
 * along the timeline. On phones you swipe the timeline instead. Short windows and
 * reduced motion get the same markup as an ordinary page, through the `reel`
 * variant.
 */
export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });
  const x = useTransform(progress, (p) => `${-p * (TRACK - 100)}vw`);
  // The line fills to just past the middle of the screen.
  const filled = useTransform(progress, (p) => (p * (TRACK - 100) + 55) / TRACK);

  /** Tabbing to something off to the side has to bring it into view. */
  function reveal(e: FocusEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || el.offsetHeight <= window.innerHeight * 2) return;
    if (!e.target.matches(":focus-visible")) return;
    const track = e.currentTarget.getBoundingClientRect();
    if (track.width <= window.innerWidth) return;
    const middle = e.target.getBoundingClientRect();
    const from = middle.left + middle.width / 2 - track.left - window.innerWidth / 2;
    const at = Math.max(0, Math.min(1, from / (track.width - window.innerWidth)));
    window.scrollTo({
      top:
        el.getBoundingClientRect().top +
        window.scrollY +
        at * (el.offsetHeight - window.innerHeight),
    });
  }

  return (
    <div
      ref={ref}
      className="pointer-events-none relative reel:-mt-20 reel:h-(--length)"
      style={{ "--length": `calc(100dvh + ${(TRACK - 100) * PACE}vw)` } as CSSProperties}
    >
      <div className="reel:sticky reel:top-0 reel:h-dvh reel:overflow-clip">
        <motion.div
          onFocus={reveal}
          style={{ "--x": x, "--w": `${TRACK}vw` } as unknown as CSSProperties}
          className="pointer-events-auto relative px-6 pt-16 sm:px-10 reel:pointer-events-none reel:flex reel:h-full reel:w-(--w) reel:translate-x-(--x) reel:p-0 reel:*:pointer-events-auto"
        >
          <header
            style={width(OPENING)}
            className="reel:mt-20 reel:flex reel:h-[calc(100%-5rem)] reel:w-(--w) reel:shrink-0 reel:items-end reel:justify-between reel:gap-[3vw] reel:px-16 reel:pb-40 xl:reel:px-24"
          >
            <div>
              <h1 className="max-w-[8em] text-[clamp(3.25rem,15vw,7rem)] font-medium leading-[0.92] tracking-[-0.05em] reel:text-[min(9vw,17dvh)]">
                {site.aboutHeadline}
              </h1>
              <p className="mt-8 max-w-[32em] text-xl leading-relaxed text-foreground/80">
                {site.aboutLead}
              </p>
            </div>
            <div className="relative mt-12 aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl bg-surface reel:mt-0 reel:h-[min(100%,38vw)] reel:w-auto reel:shrink-0">
              <Image
                src={about.headshot}
                alt={site.name}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 60rem) 30vw, 100vw"
                className="object-cover"
              />
            </div>
          </header>

          <Swipe
            as="ol"
            className="mt-20 flex flex-col gap-24 max-[60rem]:flex-row max-[60rem]:gap-4 reel:mt-0 reel:h-full reel:flex-row reel:gap-0"
          >
            {about.timeline.map((stop) => (
              <TimelineStop key={stop.when} stop={stop} />
            ))}
          </Swipe>

          <section
            style={width(CLOSING)}
            className="mt-28 reel:mt-0 reel:flex reel:h-full reel:w-(--w) reel:shrink-0 reel:flex-col reel:justify-end reel:pb-40 reel:pl-[4vw]"
          >
            <h2 className="text-[clamp(3rem,13vw,6rem)] font-medium leading-[0.92] tracking-[-0.05em] reel:text-[min(9vw,17dvh)]">
              Slowly,
              <br />
              on purpose.
            </h2>
            <p className="mt-8 max-w-[36em] text-xl leading-relaxed text-foreground/80">
              {about.workingStyle}
            </p>
            <a
              href={about.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill mt-8 min-h-11 w-fit"
            >
              Download resume
            </a>
          </section>

          <div aria-hidden className="absolute inset-x-0 bottom-24 hidden h-px bg-border reel:block">
            <motion.div style={{ scaleX: filled }} className="h-px origin-left bg-accent" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
