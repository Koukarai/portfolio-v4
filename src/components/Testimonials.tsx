import ClientReviews from "@/components/ClientReviews";
import type { Testimonial } from "@/data/content";

/** A quote on the case study page it's about. */
export function TestimonialFigure({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <figure>
      <blockquote className="max-w-[24em] text-[clamp(1.625rem,3.4vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.025em]">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-8">
        <span className="block font-medium">
          {testimonial.name ?? testimonial.company}
        </span>
        {testimonial.name && (
          <span className="mt-1 block text-sm text-muted">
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
      <h2 className="mb-12 display-2">
        In their words.
      </h2>
      <ClientReviews />
    </section>
  );
}
