"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CSSProperties, useRef, useSyncExternalStore } from "react";
import { projects } from "@/data/content";

const tiles = projects.flatMap((p) =>
  p.gallery.map((g) => ({ src: g.src, phone: p.galleryFrame === "phone" }))
);

/* Places around the middle of the screen, as percentages; the middle stays clear for the link. */
const spots = [[4, 8], [70, 4], [26, 70], [80, 62], [2, 50], [48, 2], [62, 76], [16, 28], [78, 30], [6, 78], [38, 80], [56, 14], [84, 82], [22, 4]];

/* The fly-through needs room and permission to move; otherwise it is a grid. */
const FLY =
  "(min-width: 60rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(FLY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function Tile({
  index,
  fly,
  progress,
}: {
  index: number;
  fly: boolean;
  progress: MotionValue<number>;
}) {
  const tile = tiles[index];
  const [x, y] = spots[index % spots.length];
  const depth = -(index / tiles.length) * 3200;
  const z = useTransform(progress, [0, 1], [depth, depth + 3000]);
  // Fades in from the distance and out again before it passes the viewer.
  const opacity = useTransform(z, (v) =>
    Math.max(0, Math.min(1, (v + 2200) / 800, (700 - v) / 300))
  );

  const shape = tile.phone ? "aspect-[585/1266]" : "aspect-[16/10]";
  const place = fly
    ? `absolute left-(--x) top-(--y) -mt-[3vw] -ml-[3vw] shadow-2xl ${tile.phone ? "w-[8vw]" : "w-[17vw]"}`
    : "relative";

  return (
    <motion.div
      className={`overflow-hidden rounded-lg bg-surface ${shape} ${place}`}
      style={
        {
          "--x": `${x}%`,
          "--y": `${y}%`,
          z: fly ? z : 0,
          opacity: fly ? opacity : 1,
        } as CSSProperties
      }
    >
      <Image
        src={tile.src}
        alt=""
        fill
        sizes="(min-width: 60rem) 320px, 33vw"
        className="object-cover object-top"
      />
    </motion.div>
  );
}

/** Every project screen, flying past as you scroll. */
export default function Wall() {
  const root = useRef<HTMLElement>(null);
  const fly = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(FLY).matches,
    () => false
  );
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      ref={root}
      id="screens"
      aria-labelledby="wall-title"
      // Screen height for the pinned stage, plus 220% of it to scroll through.
      className={fly ? "relative mt-24 h-[320svh]" : "relative px-6 pt-24 sm:px-10"}
    >
      <div
        className={
          fly ? "sticky top-0 h-svh overflow-hidden" : "flex flex-col gap-16"
        }
      >
        <div
          className={`flex flex-col items-center gap-6 text-center ${
            fly ? "pointer-events-none absolute inset-0 z-10 justify-center" : ""
          }`}
        >
          {fly && (
            <div
              aria-hidden
              className="absolute inset-x-[14%] inset-y-[18%] -z-10 bg-[radial-gradient(closest-side,var(--background)_45%,transparent)]"
            />
          )}
          <h2
            id="wall-title"
            className="max-w-[12em] text-[clamp(2.75rem,5vw+1rem,5.5rem)] font-medium leading-none tracking-tight"
          >
            Don&apos;t take my word for it. <span className="text-accent">Take a look.</span>
          </h2>
          <Link href="/work" className="pill pointer-events-auto bg-background">
            See all the work
          </Link>
        </div>
        <div
          aria-hidden
          className={
            fly
              ? "absolute inset-0 [perspective:1100px] [transform-style:preserve-3d]"
              : "grid grid-cols-3 gap-2"
          }
        >
          {tiles.map((t, i) => (
            <Tile key={t.src} index={i} fly={fly} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  );
}
