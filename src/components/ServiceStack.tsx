"use client";

import Link from "next/link";
import type { FocusEvent } from "react";
import { LuPlus } from "react-icons/lu";
import Cover from "@/components/Cover";
import Swipe from "@/components/Swipe";
import { projects, services } from "@/data/content";

/** Tabbing back into a panel another one has covered has to uncover it. */
function uncover(e: FocusEvent<HTMLElement>) {
  if (!e.target.matches(":focus-visible")) return;
  if (getComputedStyle(e.currentTarget).position !== "sticky") return;
  e.currentTarget.previousElementSibling?.scrollIntoView();
}

/**
 * One full-window panel per service, each sliding over the one before. Where
 * there isn't room, or motion is off, they're ordinary sections.
 */
export default function ServiceStack() {
  return (
    <div>
      {services.map((service) => (
        // `contents` lets every panel stick within the whole stack.
        <div key={service.id} className="contents">
          {/* The link target. A stuck panel can't be one: it's already "there". */}
          <div id={service.id} />
          <article
            onFocus={uncover}
            className="grid grid-cols-[minmax(0,1fr)] gap-10 rounded-t-[2rem] border-t border-border bg-background px-6 py-14 sm:px-10 reel:sticky reel:top-0 reel:h-dvh reel:grid-cols-[1fr_auto] reel:items-center reel:gap-[5vw] reel:px-16 reel:py-0 xl:reel:px-24"
          >
            <div>
              <h2 className="text-[clamp(2.5rem,11vw,5rem)] font-medium leading-[0.96] tracking-[-0.045em] reel:text-[min(5.4vw,11dvh)]">
                {service.title}
              </h2>
              <p className="mt-6 max-w-[30em] text-lg leading-relaxed text-muted">
                {service.forWho}
              </p>
              <ul className="mt-8 flex flex-col gap-3 text-lg reel:mt-[5dvh]">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <LuPlus aria-hidden className="size-4 shrink-0 translate-y-0.5 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* One or two screens take the full width; a third shares a row. */}
            <Swipe
              className={`grid grid-cols-2 gap-x-4 gap-y-5 ${
                service.proof.length === 2
                  ? "reel:w-[min(44vw,calc(100dvh-11rem))]"
                  : "reel:w-[min(44vw,calc((100dvh-11rem)*1.33))]"
              }`}
            >
              {service.proof.map((slug, i) => {
                const project = projects.find((p) => p.slug === slug)!;
                return (
                  <li
                    key={slug}
                    className={`${service.proof.length === 1 ? "max-[60rem]:w-full" : "max-[60rem]:w-[min(84%,26rem)]"} ${
                      service.proof.length === 3 && i > 0 ? "" : "col-span-2"
                    }`}
                  >
                    <Link href={`/work/${slug}`} className="group block">
                      <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-surface transition-[scale] duration-500 ease-out-expo group-hover:scale-[1.015]">
                        <Cover project={project} sizes="(min-width: 60rem) 44vw, 100vw" />
                      </span>
                      <span className="mt-2 block transition-colors group-hover:text-accent">
                        {project.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </Swipe>
          </article>
        </div>
      ))}
    </div>
  );
}
