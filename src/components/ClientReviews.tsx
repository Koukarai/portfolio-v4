import Image from "next/image";
import Link from "next/link";
import Swipe from "@/components/Swipe";
import { projects, testimonials } from "@/data/content";

/**
 * One review per client, in this order: all visible at once on wide screens, one
 * to swipe at a time on phones. Each slug needs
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
    <Swipe className="gap-x-12 min-[60rem]:columns-2 xl:columns-3">
      {clients.map((slug) => {
        const review = testimonials.find((t) => t.project === slug)!;
        const hasProject = projects.some((p) => p.slug === slug);
        return (
          <li key={slug} className="break-inside-avoid max-[60rem]:w-[min(86%,26rem)] max-[60rem]:rounded-2xl max-[60rem]:bg-surface max-[60rem]:p-6 min-[60rem]:border-t min-[60rem]:border-border min-[60rem]:py-8">
            <figure className="flex h-full flex-col justify-between">
              <blockquote className="text-[1.375rem] leading-snug min-[60rem]:text-xl">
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
    </Swipe>
  );
}
