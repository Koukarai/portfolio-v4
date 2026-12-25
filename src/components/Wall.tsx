"use client";

import {
  motion,
  MotionValue,
  useInView,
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

/* The same for upright screens: tile centres, kept above and below the title. */
const tallSpots = [[24, 16], [78, 84], [70, 22], [20, 78], [50, 8], [84, 70], [12, 30], [52, 92], [88, 10], [30, 88], [62, 28], [10, 66], [36, 24], [66, 76]];

/* Without permission to move, the screens are a still grid. */
const FLY = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(FLY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function Tile({
  index,
  load,
  fly,
  progress,
}: {
  index: number;
  load: boolean;
  fly: boolean;
  progress: MotionValue<number>;
}) {
  const tile = tiles[index];
  const [x, y] = spots[index % spots.length];
  const [tallX, tallY] = tallSpots[index % tallSpots.length];
  const depth = -(index / tiles.length) * 3200;
  const z = useTransform(progress, [0, 1], [depth, depth + 3000]);
  // Fades in from the distance and out again before it passes the viewer.
  const opacity = useTransform(z, (v) =>
    Math.max(0, Math.min(1, (v + 2200) / 800, (700 - v) / 300))
  );

  const shape = tile.phone ? "aspect-[585/1266]" : "aspect-[16/10]";
  const place = fly
    ? `absolute left-(--x) top-(--y) -mt-[3vw] -ml-[3vw] shadow-2xl portrait:left-(--tall-x) portrait:top-(--tall-y) ${
        tile.phone
          ? "w-[8vw] portrait:-mt-[24vw] portrait:-ml-[11vw] portrait:w-[22vw]"
          : "w-[17vw] portrait:-mt-[15vw] portrait:-ml-[24vw] portrait:w-[48vw]"
      }`
    : "relative";

  return (
    <motion.div
      className={`overflow-hidden rounded-lg bg-surface ${shape} ${place}`}
      style={
        {
          "--x": `${x}%`,
          "--y": `${y}%`,
          "--tall-x": `${tallX}%`,
          "--tall-y": `${tallY}%`,
          z: fly ? z : 0,
          opacity: fly ? opacity : 1,
        } as CSSProperties
      }
    >
      {load && (
        <Image
          src={tile.src}
          alt=""
          fill
          sizes="(orientation: portrait) 60vw, 320px"
          className="object-cover object-top"
        />
      )}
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
  // Browsers fetch lazy images from a long way off, which here means all of them
  // competing with the top of the page. Wait until this is half a screen away.
  const near = useInView(root, { once: true, margin: "50% 0px" });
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
      // lvh, so a phone's collapsing address bar neither resizes nor uncovers it.
      className={fly ? "relative mt-24 h-[320lvh]" : "relative px-6 pt-24 sm:px-10"}
    >
      <div
        className={
          fly ? "sticky top-0 h-lvh overflow-hidden" : "flex flex-col gap-16"
        }
      >
        <div
          className={`flex flex-col items-center gap-6 text-center ${
            fly ? "pointer-events-none absolute inset-0 z-10 justify-center px-6" : ""
          }`}
        >
          {fly && (
            <div
              aria-hidden
              className="absolute inset-x-[14%] inset-y-[18%] -z-10 bg-[radial-gradient(closest-side,var(--background)_45%,transparent)] max-[60rem]:inset-x-0 max-[60rem]:bg-[linear-gradient(transparent,var(--background)_35%,var(--background)_65%,transparent)] max-[60rem]:portrait:inset-y-[27%]"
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
            <Tile key={t.src} index={i} load={near} fly={fly} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  );
}
