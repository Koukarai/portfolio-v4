import Image from "next/image";
import Link from "next/link";
import HeroEyes from "@/components/HeroEyes";
import { site } from "@/data/content";

export default function Hero() {
  return (
    // Fills the screen under the 5rem nav, with no bottom padding: the figure's
    // flat lower edge has to sit on the section's own.
    <section className="flex min-h-[calc(100dvh-5rem)] flex-col justify-between gap-6 border-b border-border px-6 pt-6 lg:gap-12 lg:pt-10 sm:px-10 lg:flex-row lg:items-stretch lg:px-16 xl:px-24">
      <div className="flex flex-col justify-center lg:flex-1 lg:pb-20">
        <h1 className="max-w-[14em] text-[clamp(2.5rem,5.4vw,5.25rem)] font-medium leading-[1.02] tracking-tight">
          {site.heroHeadline}
        </h1>
        <p className="mt-8 max-w-xl text-lg text-foreground/75 sm:text-xl">
          {site.heroLine}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="pill pill-solid"
          >
            Start a project
          </Link>
          <a href="#screens" className="pill min-h-11">
            See the work
          </a>
        </div>
      </div>

      {/* On phones the figure takes whatever height the text leaves, so it
          stays on the first screen. */}
      <div className="relative min-h-48 flex-1 lg:min-h-0 lg:flex-none lg:self-end">
        {/* 4/5 is what HeroEyes was measured against. On wide screens the width
            is capped by screen height so the cap never runs under the nav. */}
        <div className="absolute bottom-0 left-1/2 aspect-[4/5] h-full max-h-[min(27.5rem,calc((100vw-3rem)*1.25))] -translate-x-1/2 lg:relative lg:left-0 lg:h-auto lg:max-h-none lg:w-[min(42vw,calc((100dvh-7rem)*0.8),36rem)] lg:translate-x-0">
          <Image
            src="/images/hero-graphic.png"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 576px, 352px"
            className="object-cover object-bottom"
          />
          <HeroEyes />
        </div>
      </div>
    </section>
  );
}
