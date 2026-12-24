"use client";

import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { type CSSProperties, useRef, useState } from "react";
import Cover from "@/components/Cover";
import type { Project } from "@/data/content";

/** Scroll given to each step between projects, in screen heights. */
const STEP = 75;

/** One screen on the curve. `position` is which project is centred, as a float. */
function ReelCard({
  project,
  index,
  position,
  onFocus,
}: {
  project: Project;
  index: number;
  position: MotionValue<number>;
  onFocus: () => void;
}) {
  const offset = (p: number) => index - p;
  const x = useTransform(position, (p) => `${offset(p) * 84}%`);
  const rotateY = useTransform(
    position,
    (p) => Math.max(-1.4, Math.min(1.4, offset(p))) * -38,
  );
  const z = useTransform(position, (p) => Math.abs(offset(p)) * -260);
  const opacity = useTransform(position, (p) =>
    Math.max(0, 1 - Math.max(0, Math.abs(offset(p)) - 0.15) * 0.62),
  );
  // Whatever is nearest the middle sits on top and takes the click.
  const zIndex = useTransform(position, (p) => 50 - Math.round(Math.abs(offset(p)) * 10));

  return (
    <motion.li
      style={{ x, z, rotateY, opacity, zIndex }}
      className="absolute inset-0 will-change-transform"
    >
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.title}. ${project.description}`}
        onFocus={onFocus}
        className="relative block size-full overflow-hidden rounded-2xl bg-background shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]"
      >
        <Cover project={project} eager={index === 0} />
      </Link>
    </motion.li>
  );
}

/** Rolls past like a departure board, in step with the reel. */
function ReelName({
  title,
  index,
  position,
}: {
  title: string;
  index: number;
  position: MotionValue<number>;
}) {
  const y = useTransform(position, (p) => `${(index - p) * 100}%`);
  return (
    <motion.span style={{ y }} className="absolute inset-0 whitespace-nowrap">
      {title}
    </motion.span>
  );
}

function Reel({
  projects,
  position,
  active,
  jump,
}: {
  projects: Project[];
  position: MotionValue<number>;
  active: number;
  jump: (index: number) => void;
}) {
  const current = projects[active];

  return (
    <div className="hidden min-h-0 flex-1 flex-col reel:flex">
      <div className="flex min-h-0 flex-1 items-center justify-center perspective-[1600px]">
        <ul className="pointer-events-auto relative aspect-[2/1] w-[min(62vw,(100dvh-23rem)*2)] transform-3d">
          {projects.map((project, i) => (
            <ReelCard
              key={project.slug}
              project={project}
              index={i}
              position={position}
              onFocus={() => jump(i)}
            />
          ))}
        </ul>
      </div>

      {/* The cards carry the accessible names; this is the visual version. */}
      <div aria-hidden className="pointer-events-auto flex items-end justify-between gap-10 px-16 xl:px-24">
        <span className="relative h-[1.15em] min-w-0 flex-1 overflow-hidden text-[min(6vw,13dvh)] font-medium leading-[1.1] tracking-[-0.04em]">
          {projects.map((project, i) => (
            <ReelName key={project.slug} title={project.title} index={i} position={position} />
          ))}
        </span>
        <div className="flex h-36 w-[min(25rem,34vw)] shrink-0 flex-col items-start justify-between pb-2">
          <p key={current.slug} className="reel-copy line-clamp-4 text-[0.9375rem] leading-relaxed text-foreground/80">
            {current.description}
          </p>
          <Link href={`/work/${current.slug}`} tabIndex={-1} className="text-sm font-medium underline decoration-accent decoration-2 transition-colors hover:text-accent">
            Read the story
          </Link>
        </div>
      </div>

      <div className="pointer-events-auto mx-16 mb-6 mt-6 flex border-t border-border xl:mx-24">
        {projects.map((project, i) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => jump(i)}
            aria-current={i === active || undefined}
            className="-mt-px flex-1 cursor-pointer border-t-2 border-transparent pt-3 text-left text-[0.8125rem] text-muted transition-colors duration-300 hover:text-foreground aria-[current]:border-accent aria-[current]:text-foreground"
          >
            {project.title}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Phones, short windows and reduced motion: every project, one after another. */
function List({ projects }: { projects: Project[] }) {
  return (
    <ul className="mt-10 grid gap-12 px-6 sm:grid-cols-2 sm:gap-x-8 sm:px-10 lg:px-16 xl:px-24 reel:hidden">
      {projects.map((project, i) => (
        <li key={project.slug} className={i === 0 ? "sm:col-span-2" : undefined}>
          <Link href={`/work/${project.slug}`} className="group block">
            <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-surface">
              <Cover project={project} eager={i === 0} />
            </span>
            <h2 className="mt-4 text-3xl font-medium leading-none tracking-tight transition-colors group-hover:text-accent">
              {project.title}
            </h2>
            <p className="mt-2 line-clamp-2 max-w-[60ch] leading-relaxed text-muted">{project.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorkReel({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = projects.length - 1;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // Rest on each project, then move briskly to the next, so nothing is ever
  // left stranded halfway between two.
  const target = useTransform(scrollYProgress, (progress) => {
    const at = progress * last;
    const from = Math.floor(at);
    const t = Math.max(0, Math.min(1, (at - from - 0.25) / 0.5));
    return from + t * t * (3 - 2 * t);
  });
  const position = useSpring(target, { stiffness: 140, damping: 26, mass: 0.6 });
  useMotionValueEvent(position, "change", (p) =>
    setActive(Math.max(0, Math.min(last, Math.round(p)))),
  );

  function jump(index: number) {
    const el = ref.current;
    if (!el || last < 1) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (index / last) * (el.offsetHeight - window.innerHeight),
    });
  }

  return (
    // Slides up under the nav so the whole stage fits the first screen. The
    // stage ignores the pointer except on its controls, or it would cover the
    // nav's links.
    <div
      ref={ref}
      className="pointer-events-none relative reel:-mt-20 reel:h-(--reel)"
      style={{ "--reel": `${100 + last * STEP}dvh` } as CSSProperties}
    >
      <div className="flex flex-col pt-24 reel:sticky reel:top-0 reel:h-dvh reel:overflow-clip reel:pt-20">
        <h1 className="display-1 px-6 sm:px-10 lg:px-16 xl:px-24 reel:text-[clamp(1.75rem,2.6vw,2.5rem)]">
          What I&apos;ve built.
        </h1>
        <div className="pointer-events-auto reel:hidden">
          <List projects={projects} />
        </div>
        <Reel projects={projects} position={position} active={active} jump={jump} />
      </div>
    </div>
  );
}
