import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/content";

export default function ContactTeaser() {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16 xl:px-24">
      <SectionHeading title="START A PROJECT" />
      <Reveal>
        <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-medium leading-[0.95] tracking-tight">
          {site.ctaLead}
          <br />
          <span className="text-accent">{site.ctaHighlight}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-md text-muted">{site.ctaBody}</p>
      </Reveal>
      {/* Reveal rather than a mask wipe: a wipe's resting state is clipped by
          overflow-hidden rather than faded, so a missed trigger leaves the CTA
          permanently invisible. That cost us this link once already. */}
      <Reveal delay={0.15} className="mt-10">
        <Link
          href="/contact"
          className="pill"
        >
          GET IN TOUCH
        </Link>
      </Reveal>
    </section>
  );
}
