"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/Gallery";
import type { GalleryImage } from "@/data/content";

export type Chapter = {
  heading: string;
  body: string[];
  /** Screens shown beside this chapter. Empty keeps the previous ones up. */
  screens: GalleryImage[];
};

function Screens({ images, phoneAspect }: { images: GalleryImage[]; phoneAspect?: string }) {
  return (
    <div
      className={
        phoneAspect
          ? "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 lg:flex lg:justify-center lg:gap-6 lg:px-10"
          : "flex flex-col gap-5"
      }
    >
      {images.map((image) => (
        <figure
          key={image.src}
          className={
            phoneAspect
              ? "lg:w-[min(30%,calc((100dvh-14rem)*0.46))]"
              : "lg:max-w-(--fit)"
          }
          // Stacked 2:1 screens and their captions have to fit the window.
          style={
            {
              "--fit": `calc((100dvh - ${3 + images.length * 3.5}rem) / ${images.length} * 2)`,
            } as CSSProperties
          }
        >
          {phoneAspect ? (
            <PhoneFrame image={image} aspect={phoneAspect} />
          ) : (
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-surface lg:rounded-l-none lg:rounded-r-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          )}
          {/* The alt text already says this to a screen reader. */}
          <figcaption
            aria-hidden
            className={`mt-3 text-sm leading-snug text-muted ${phoneAspect ? "hidden lg:block" : "lg:pl-16 xl:pl-24"}`}
          >
            {image.alt}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * The write-up. On wide screens the project's screens stay pinned on the left
 * and change as each chapter reaches the middle; below that they sit inline.
 */
export default function Story({
  chapters,
  phoneAspect,
}: {
  chapters: Chapter[];
  /** Set for apps: draws the screens as phones at this aspect. */
  phoneAspect?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // A line across the middle of the window; whichever chapter crosses it wins.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.chapter));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const el of ref.current?.children ?? []) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The chapter whose screens are up: the latest one so far that has any.
  const showing = chapters.findLastIndex((c, i) => i <= active && c.screens.length > 0);

  return (
    <div className="grid lg:grid-cols-[1.35fr_1fr] lg:gap-16 xl:gap-20">
      <div className="sticky top-0 hidden h-dvh lg:block">
        {chapters.map((chapter, i) =>
          chapter.screens.length > 0 ? (
            <div
              key={chapter.heading}
              aria-hidden={i !== showing}
              className={`absolute inset-0 flex flex-col justify-center transition-[clip-path,opacity] duration-700 ease-out-expo ${
                i === showing
                  ? "[clip-path:inset(0)]"
                  : i < showing
                    ? "opacity-0 [clip-path:inset(0)]"
                    : "[clip-path:inset(100%_0_0_0)]"
              }`}
            >
              <Screens images={chapter.screens} phoneAspect={phoneAspect} />
            </div>
          ) : null,
        )}
      </div>

      <div ref={ref} className="px-6 sm:px-10 lg:py-[20dvh] lg:pl-0 lg:pr-16 xl:pr-24">
        {chapters.map((chapter, i) => (
          <section
            key={chapter.heading}
            data-chapter={i}
            className="py-12 lg:flex lg:min-h-[60dvh] lg:flex-col lg:justify-center lg:py-20"
          >
            <h2 className="text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.03em]">
              {chapter.heading}
            </h2>
            {chapter.screens.length > 0 && (
              <div className="mt-8 lg:hidden">
                <Screens images={chapter.screens} phoneAspect={phoneAspect} />
              </div>
            )}
            <div className="mt-7 flex max-w-[60ch] flex-col gap-5 text-lg leading-relaxed text-foreground/80">
              {chapter.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
