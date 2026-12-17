"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { projects, testimonials } from "@/data/content";

/**
 * One bubble per client. Each needs two square, transparent logos in
 * public/images/clients/: <slug>-light.webp and <slug>-dark.webp. A review
 * always shows beside the bubbles; hovering, focusing or tapping a bubble
 * swaps in that client's. Without a `testimonials` entry for the slug, the
 * panel shows `about` instead. The case study link appears once the slug
 * exists in `projects`.
 */
const clients = [
  { slug: "seven-lugard", name: "Seven Lugard Apartments", about: "Booking site and admin panel for serviced apartments in Enugu." },
  { slug: "box55", name: "Box 55", about: "Booking site and staff dashboard for serviced apartments in Enugu." },
  { slug: "jo-properties", name: "JO Properties", about: "Website and listings for a real estate agent in Lagos." },
  { slug: "highend-escapes", name: "Highend Escapes", about: "Website for a luxury travel company." },
  { slug: "azap", name: "AZAP", about: "A home services marketplace for customers, providers and admins." },
  { slug: "st-peters-agro", name: "St. Peter's Agro", about: "Grocery storefront with WhatsApp ordering and an admin dashboard." },
  { slug: "artsterix", name: "Artsterix", about: "Website for an architectural design studio." },
  { slug: "iron-league", name: "The Iron League", about: "Website for Nigeria's competitive Clash Royale league." },
  { slug: "laddove", name: "Laddove Cookies", about: "Website for a cookie brand." },
];

// Honeycomb: three rows of three, the middle one nudged half a bubble right.
const rows = [clients.slice(0, 3), clients.slice(3, 6), clients.slice(6)];

export default function ClientCluster() {
  const [selected, setSelected] = useState(clients[0].slug);
  const router = useRouter();

  return (
    <Reveal>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 mx-auto flex w-full max-w-[min(27rem,86%)] lg:order-1 flex-col items-center [--gap:0.625rem] [--size:calc((100%-3*var(--gap))/4)] sm:[--gap:0.75rem]">
          {rows.map((row, r) => (
            <div
              key={r}
              className={`flex w-full justify-center gap-[var(--gap)] ${r > 0 ? "-mt-[2%]" : ""}`}
            >
              {/* Padding would shrink this row's bubbles (--size is a % of the
                  row), so an empty bubble-wide slot does the nudge instead. */}
              {r === 1 && <span aria-hidden className="w-[var(--size)] shrink-0" />}
              {row.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={selected === c.slug}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(c.slug)}
                  onFocus={() => setSelected(c.slug)}
                  onClick={() => {
                    setSelected(c.slug);
                    // With a mouse, hovering already showed the quote, so a
                    // click goes to the project. On touch a tap only selects;
                    // the link is under the quote.
                    if (
                      matchMedia("(hover: hover)").matches &&
                      projects.some((p) => p.slug === c.slug)
                    )
                      router.push(`/work/${c.slug}`);
                  }}
                  className={`aspect-square w-[var(--size)] shrink-0 overflow-hidden rounded-full border bg-[var(--bubble)] shadow-[var(--bubble-shadow)] outline-none transition-[scale,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    selected === c.slug ? "scale-110 border-accent" : "border-border"
                  }`}
                >
                  {(["black", "white"] as const).map((logo) => (
                    <Image
                      key={logo}
                      data-logo={logo}
                      src={`/images/clients/${c.slug}-${logo === "black" ? "light" : "dark"}.webp`}
                      alt=""
                      width={400}
                      height={400}
                      sizes="112px"
                      className="size-full"
                    />
                  ))}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Every client's quote is rendered into the same grid cell and only
            the selected one is visible, so the panel is always as tall as the
            longest quote and switching never moves the page. */}
        <div aria-live="polite" className="order-1 grid lg:order-2">
          {clients.map((c) => {
            // One quote per client, even for those with several.
            const quote = testimonials.find((t) => t.project === c.slug);
            const active = c.slug === selected;
            return (
              <figure
                key={c.slug}
                aria-hidden={!active}
                className={`[grid-area:1/1] transition-[opacity,translate,filter,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "visible translate-y-0 opacity-100 blur-none"
                    : "invisible translate-y-2 opacity-0 blur-[4px]"
                }`}
              >
                <blockquote className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                  {quote ? <>&ldquo;{quote.quote}&rdquo;</> : c.about}
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  {quote?.name ? (
                    <>
                      <span className="font-medium">{quote.name}</span>
                      <span className="text-muted">
                        {quote.role && `, ${quote.role}`}, {c.name}
                      </span>
                    </>
                  ) : (
                    <span className="font-medium">{c.name}</span>
                  )}
                </figcaption>
                {projects.some((p) => p.slug === c.slug) && (
                  <Link
                    href={`/work/${c.slug}`}
                    className="mt-6 inline-block font-mono text-xs tracking-widest text-muted underline decoration-border underline-offset-8 transition-colors hover:text-accent"
                  >
                    VIEW THE PROJECT
                  </Link>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
