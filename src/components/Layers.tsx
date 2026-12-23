"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useRef } from "react";

/** Top to bottom: what a finished site is made of. */
const layers: { name: string; line: string; face: ReactNode }[] = [
  {
    name: "Design",
    line: "What your customers see.",
    face: <Screen src="/images/case-studies/box55-hero.webp" priority />,
  },
  {
    name: "Build",
    line: "Bookings, payments and forms that work.",
    face: <Screen src="/images/case-studies/box55-reservation.webp" />,
  },
  {
    name: "Database",
    line: "Every record, kept in one place.",
    face: <Table />,
  },
  {
    name: "Going live",
    line: "Domain, hosting and email in your name.",
    face: <Accounts />,
  },
];

function Screen({ src, priority }: { src: string; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      priority={priority}
      sizes="(min-width: 60rem) 50vw, 70vw"
      className="object-cover object-top"
    />
  );
}

/** An illustration, so it has column names but no made-up records. */
function Table() {
  return (
    <div className="grid size-full grid-cols-4 grid-rows-6 font-mono text-[calc(var(--plate)*0.03)]">
      {["guest", "unit", "check_in", "paid"].map((column) => (
        <span key={column} className="flex items-center border-b border-accent/50 px-[12%] text-accent">
          {column}
        </span>
      ))}
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className="flex items-center border-b border-border px-[12%]">
          <span
            className="h-[22%] rounded-full bg-muted/40"
            style={{ width: `${45 + ((i * 37) % 50)}%` }}
          />
        </span>
      ))}
    </div>
  );
}

function Accounts() {
  return (
    <div className="grid size-full grid-cols-3 gap-[3%] p-[5%]">
      {["Domain", "Hosting", "Email"].map((account) => (
        <span
          key={account}
          className="flex flex-col justify-between rounded-[6%] border border-border p-[12%] text-[calc(var(--plate)*0.042)] font-medium"
        >
          <span className="size-[calc(var(--plate)*0.03)] rounded-full bg-accent" />
          {account}
        </span>
      ))}
    </div>
  );
}

/**
 * The opening of /services. A site faces you, then tips over and comes apart
 * into its layers as you scroll. All of it hangs off one number, --p: 0 is
 * whole, 1 is apart. Phones, short windows and reduced motion hold it at 1.
 */
export default function Layers() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // Comes apart, then holds long enough to be read.
  const apart = useTransform(scrollYProgress, [0.02, 0.7], [0, 1]);
  const s = useSpring(apart, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    // The scene runs up behind the nav, so only its text takes the pointer.
    <section ref={ref} className="pointer-events-none reel:-mt-20 reel:h-[270dvh]">
      <motion.div
        style={{ "--s": s } as unknown as CSSProperties}
        className="grid gap-12 overflow-clip px-6 pt-16 [--p:1] [--plate:min(62vw,28rem)] sm:px-10 reel:sticky reel:top-0 reel:h-dvh reel:grid-cols-[1fr_1fr] reel:items-center reel:gap-8 reel:px-16 reel:pt-0 reel:[--p:var(--s)] reel:[--plate:min(39vw,60dvh)] xl:reel:px-24"
      >
        <div className="pointer-events-auto relative z-10">
          <h1 className="text-[clamp(2.25rem,10vw,5rem)] font-medium leading-[0.96] tracking-[-0.045em] reel:whitespace-nowrap reel:text-[min(4.7vw,10dvh)]">
            The whole thing,
            <br />
            <span className="text-accent">not just the screens.</span>
          </h1>
          <p className="mt-6 max-w-[34em] text-lg leading-relaxed text-foreground/80">
            Design, build, the database behind it and getting it live. Every
            service below links to work that&apos;s already built.
          </p>
          <ol className="mt-10 max-w-lg reel:mt-[5dvh]">
            {layers.map(({ name, line }, i) => (
              <li
                key={name}
                style={{ opacity: `clamp(0, var(--p) * 5 - ${0.5 + i}, 1)` }}
                className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-border py-3 reel:py-[1.5dvh]"
              >
                <span className="text-xl font-medium tracking-tight">{name}</span>
                <span className="text-muted">{line}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-hidden
          className="flex h-[calc(var(--plate)*1.4)] items-center justify-center reel:h-full"
        >
          <div
            className="relative aspect-[2/1] w-(--plate) transform-3d"
            style={{
              transform:
                "scale(calc(1.08 - var(--p) * 0.08)) rotateX(calc(var(--p) * 56deg)) rotateZ(calc(var(--p) * -36deg))",
            }}
          >
            {layers.map(({ name, face }, i) => (
              <div
                key={name}
                className="absolute inset-0 overflow-hidden rounded-[2.5%/5%] border border-border bg-surface shadow-md"
                style={{
                  // The extra pixel each keeps them in order while together.
                  transform: `translateZ(calc(var(--p) * var(--plate) * ${(1.5 - i) * 0.3} - ${i}px))`,
                }}
              >
                {face}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
