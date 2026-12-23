import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroEyes from "@/components/HeroEyes";

export const metadata: Metadata = { title: "Page not found | Terrence" };

export default function NotFound() {
  return (
    <section className="flex flex-1 flex-col justify-between gap-12 border-b border-border px-6 pt-16 sm:px-10 lg:flex-row lg:px-16 xl:px-24">
      <div className="flex flex-col justify-center lg:pb-20">
        <h1 className="display-1">
          Nothing
          <br />
          to see here.
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
          This page doesn&apos;t exist, or it&apos;s moved somewhere I
          haven&apos;t linked yet.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="pill pill-solid">
            Back to home
          </Link>
          <Link href="/work" className="pill min-h-11">
            See the work
          </Link>
        </div>
      </div>
      {/* 4/5 is what HeroEyes was measured against. */}
      <div className="relative aspect-[4/5] w-[min(70vw,20rem)] self-center lg:w-[min(36vw,28rem)] lg:self-end">
        <Image
          src="/images/hero-graphic.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 448px, 320px"
          className="object-cover object-bottom"
        />
        <HeroEyes />
      </div>
    </section>
  );
}
