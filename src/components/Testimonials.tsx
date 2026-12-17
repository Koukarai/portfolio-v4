import ClientCluster from "@/components/ClientCluster";
import SectionHeading from "@/components/SectionHeading";
import type { Testimonial } from "@/data/content";

/** A quote on the case study page it's about. */
export function TestimonialFigure({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <figure className="border-t border-border pt-6">
      <blockquote className="text-lg leading-relaxed text-muted">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5">
        <span className="block font-medium">
          {testimonial.name ?? testimonial.company}
        </span>
        {testimonial.name && (
          <span className="mt-1 block font-mono text-xs tracking-widest text-muted">
            {[testimonial.role, testimonial.company].filter(Boolean).join(", ")}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/** The homepage section, between the work and the call to action. */
export default function Testimonials() {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16 xl:px-24">
      <SectionHeading title="CLIENTS" />
      <ClientCluster />
    </section>
  );
}
