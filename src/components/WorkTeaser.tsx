import Link from "next/link";
import ProjectStack from "@/components/ProjectStack";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/content";

// The homepage slider: finished work that's in production, in this order.
// Everything else lives on /work. Numbered by position here, so the cards
// read 01 to 03 rather than by their place in the full list.
const featured = ["box55", "seven-lugard", "jo-properties"].map((slug, i) => ({
  ...projects.find((p) => p.slug === slug)!,
  index: String(i + 1).padStart(2, "0"),
}));

export default function WorkTeaser() {
  return (
    <section className="px-6 pt-24 sm:px-10 lg:px-16 xl:px-24">
      <SectionHeading title="FEATURED WORK" />
      <ProjectStack projects={featured} />
      <Reveal className="relative z-10 mt-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-muted transition-colors hover:text-accent"
        >
          VIEW ALL WORK
        </Link>
      </Reveal>
    </section>
  );
}
