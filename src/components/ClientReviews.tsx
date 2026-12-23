import Image from "next/image";
import Link from "next/link";
import { projects, testimonials } from "@/data/content";

/**
 * One review per client, all visible at once, in this order. Each slug needs
 * two square, transparent logos in public/images/clients/: <slug>-light.webp
 * and <slug>-dark.webp.
 */
const clients = [
  "seven-lugard",
  "box55",
  "jo-properties",
  "highend-escapes",
  "st-peters-agro",
  "artsterix",
  "iron-league",
  "laddove",
];

export default function ClientReviews() {
  return (
    <ul className="gap-x-12 md:columns-2 xl:columns-3">
      {clients.map((slug) => {
        const review = testimonials.find((t) => t.project === slug)!;
        const hasProject = projects.some((p) => p.slug === slug);
        return (
          <li key={slug} className="break-inside-avoid border-t border-border py-8">
            <figure>
              <blockquote className="text-xl leading-snug">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {(["black", "white"] as const).map((logo) => (
                  <Image
                    key={logo}
                    data-logo={logo}
                    src={`/images/clients/${slug}-${logo === "black" ? "light" : "dark"}.webp`}
                    alt=""
                    width={400}
                    height={400}
                    sizes="64px"
                    className="size-16 shrink-0"
                  />
                ))}
                <span className="text-sm">
                  <span className="block font-medium">{review.name}</span>
                  <span className="block text-muted">
                    {review.role}, {review.company}
                  </span>
                  {hasProject && (
                    <Link
                      href={`/work/${slug}`}
                      aria-label={`View the ${review.company} project`}
                      className="mt-1 inline-block py-1 underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                    >
                      View the project
                    </Link>
                  )}
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
