"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Two screenshots of the same viewport, one over the other. The range input is
 * the control (keyboard and screen readers get it for free); it's stretched
 * invisibly over the images so dragging anywhere moves the divide.
 */
export default function BeforeAfter({
  before,
  after,
  beforeLabel,
  aspect,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  aspect: string;
}) {
  const [split, setSplit] = useState(50);

  return (
    <figure className="mt-16">
      <span className="font-mono text-xs tracking-widest text-muted">
        BEFORE AND AFTER
      </span>
      <div
        className={`relative mt-6 ${aspect} select-none overflow-hidden rounded-2xl border border-border`}
      >
        <Image src={after} alt="The site now" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <Image src={before} alt={beforeLabel} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_12px_rgb(0_0_0/0.5)]"
          style={{ left: `${split}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg">
            {/* Drawn, not a ↔ character: iOS turns that into an emoji. */}
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 6 3 10l4 4M13 6l4 4-4 4" />
            </svg>
          </span>
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] tracking-widest text-white">
          BEFORE
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] tracking-widest text-white">
          AFTER
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Drag to compare the old site with the new one"
          className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
        <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-accent" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{beforeLabel}</figcaption>
    </figure>
  );
}
