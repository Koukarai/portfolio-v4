"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Eye openings, traced from public/images/hero-graphic.png (736x1308) and mapped
 * into the hero container, which renders the image as `object-cover
 * object-bottom` at a fixed 4/5 aspect. Because the image is narrower than 4/5,
 * cover always scales by width, so these percentages hold at every breakpoint.
 */
type Eye = {
  /** The opening's box, in % of the container. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** Its outline within that box, so the iris tucks behind the lids. */
  outline: string;
};

const EYES: Eye[] = [
  {
    left: 37.36,
    top: 45.11,
    width: 14.13,
    height: 6.63,
    outline:
      "0% 11%, 3% 7%, 19% 2%, 59% 0%, 79% 0%, 100% 6%, 100% 42%, 97% 58%, 91% 75%, 86% 83%, 77% 92%, 65% 100%, 53% 100%, 35% 92%, 26% 83%, 19% 75%, 11% 58%, 5% 42%, 1% 25%",
  },
  {
    left: 65.35,
    top: 45.33,
    width: 9.24,
    height: 6.2,
    outline:
      "0% 0%, 19% 2%, 38% 5%, 59% 10%, 78% 16%, 100% 22%, 100% 41%, 97% 57%, 93% 75%, 87% 82%, 78% 91%, 66% 100%, 46% 100%, 32% 91%, 25% 82%, 16% 66%, 9% 50%, 4% 32%, 1% 16%",
  },
];

/** Iris diameter, in % of container width. */
const IRIS_PCT = 6.2;

/** Where the iris rests down the opening. High enough for the lid to cover its top. */
const REST = 0.4;

/** How far the iris can travel up or down, in % of container width. */
const TRAVEL_Y_PCT = 1.1;

/** Distance at which the eyes reach full deflection. */
const SATURATION_PX = 520;

export default function HeroEyes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offsets, setOffsets] = useState(() => EYES.map(() => ({ x: 0, y: 0 })));
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Never subscribe when motion is unwanted; the render below pins the
    // pupils centred, so there is no stale offset left behind either.
    if (shouldReduceMotion) return;

    function handleMove(e: MouseEvent) {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width) return;

      setOffsets(
        EYES.map((eye) => {
          const cx = rect.left + ((eye.left + eye.width / 2) / 100) * rect.width;
          const cy = rect.top + ((eye.top + eye.height * REST) / 100) * rect.height;
          const dx = e.clientX - cx;
          const dy = e.clientY - cy;
          const dist = Math.hypot(dx, dy) || 1;

          // As far as the corners of the opening, and no further.
          const rx = (((eye.width - IRIS_PCT) / 2) * rect.width) / 100;
          const ry = (TRAVEL_Y_PCT * rect.width) / 100;
          const reach = Math.min(1, dist / SATURATION_PX);

          return {
            x: (dx / dist) * rx * reach,
            y: (dy / dist) * ry * reach,
          };
        }),
      );
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [shouldReduceMotion]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      <svg aria-hidden className="absolute size-0">
        <radialGradient id="iris" cx="0.5" cy="0.85" r="0.8">
          <stop offset="0" stopColor="#8f5629" />
          <stop offset="0.5" stopColor="#5a3015" />
          <stop offset="1" stopColor="#2c1509" />
        </radialGradient>
        <radialGradient id="iris-rim">
          <stop offset="0.74" stopColor="#140904" stopOpacity="0" />
          <stop offset="1" stopColor="#140904" />
        </radialGradient>
      </svg>
      {EYES.map((eye, i) => {
        const { x, y } = shouldReduceMotion ? { x: 0, y: 0 } : offsets[i];
        return (
          <span
            key={eye.left}
            className="absolute block"
            style={{
              left: `${eye.left}%`,
              top: `${eye.top}%`,
              width: `${eye.width}%`,
              height: `${eye.height}%`,
              clipPath: `polygon(${eye.outline})`,
            }}
          >
            <svg
              viewBox="0 0 100 100"
              aria-hidden
              className="absolute left-1/2 block aspect-square overflow-visible transition-transform duration-150 ease-out"
              style={{
                top: `${REST * 100}%`,
                width: `${(IRIS_PCT / eye.width) * 100}%`,
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
              }}
            >
              {/* Iris: brown, lighter towards the bottom, with a dark rim. */}
              <circle cx="50" cy="50" r="50" fill="url(#iris)" />
              <circle cx="50" cy="50" r="50" fill="url(#iris-rim)" />
              <circle cx="50" cy="50" r="28" fill="#0b0605" />
              {/* Catchlights. */}
              <circle cx="37" cy="36" r="9.5" fill="#fff" />
              <circle cx="66" cy="67" r="4" fill="#fff" fillOpacity="0.45" />
            </svg>
            {/* The lid's shadow falls across the whole eye. */}
            <span className="absolute inset-0 block bg-[linear-gradient(#140a06b3,transparent_38%)]" />
          </span>
        );
      })}
    </div>
  );
}
