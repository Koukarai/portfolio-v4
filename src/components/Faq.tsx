import { LuPlus } from "react-icons/lu";

/* Each answer restates the brief form or the "How it works" steps. */
const faqs = [
  {
    q: "What does it cost?",
    a: "It depends on what you need. You get the price in writing before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the size of the job. The quote says how long yours will take. Highend Escapes took two weeks.",
  },
  {
    q: "How do we start?",
    a: "Fill in the brief with what you need, a rough budget and when. I reply with what I'd build, what it costs and how long it takes.",
  },
  {
    q: "Do I pay up front?",
    a: "Work starts on a deposit.",
  },
  {
    q: "Will I see it before it's finished?",
    a: "Yes. You see a working preview as it comes together, not just at the end.",
  },
  {
    q: "Who owns it when it's done?",
    a: "It goes live on accounts in your name, and you get everything you need to run it.",
  },
];

export default function Faq() {
  return (
    <div id="faq" className="faq mt-24 scroll-mt-6">
      <h2 className="mb-12 display-2">
        Questions people ask.
      </h2>
      <div className="grid items-center lg:grid-cols-[1fr_18rem]">
        <div>
          {faqs.map(({ q, a }, i) => (
            // One name for all of them, so opening one closes the rest.
            <details key={q} name="faq" open={i === 0} className="group border-t border-border last:border-b">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-xl font-medium transition-colors hover:text-accent group-open:text-accent sm:text-2xl [&::-webkit-details-marker]:hidden">
                <span>{q}</span>
                {/* The line out to the dial. */}
                <span aria-hidden className="hidden h-px flex-1 bg-border transition-colors group-open:bg-accent lg:block" />
                <span aria-hidden className="hidden size-2.5 rounded-full bg-border transition-colors group-open:bg-accent lg:block" />
                <LuPlus aria-hidden className="ml-auto size-5 shrink-0 transition-[rotate] duration-300 group-open:rotate-45 lg:hidden" />
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>

        {/* Half a dial that turns to the open question. */}
        <div aria-hidden className="relative hidden h-[28rem] overflow-hidden lg:block">
          <div className="absolute left-8 top-1/2 size-[26rem] -translate-y-1/2">
            <div className="absolute inset-0 rounded-full border border-dashed border-accent/40" />
            <div className="faq-ticks absolute inset-8 rounded-full" />
            <div className="absolute inset-24 rounded-full bg-accent/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
