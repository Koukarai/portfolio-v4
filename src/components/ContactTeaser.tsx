import Link from "next/link";
import { site } from "@/data/content";

/** The closing call to action, shared by every page except /contact. */
export default function ContactTeaser() {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16 xl:px-24">
      <h2 className="display-1">
        {site.ctaLead}
        <br />
        <span className="text-accent">{site.ctaHighlight}</span>
      </h2>
      <div className="mt-10 flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-md text-lg leading-relaxed text-muted">{site.ctaBody}</p>
        <Link href="/contact" className="pill pill-solid">
          Start a project
        </Link>
      </div>
    </section>
  );
}
