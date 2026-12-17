import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { process, projects, services } from "@/data/content";

export default function Services() {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16 xl:px-24">
      <SectionHeading title="SERVICES" />

      <Reveal>
        <h1 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tight">
          THE WHOLE THING,
          <br />
          <span className="text-accent">NOT JUST THE SCREENS</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Design, build, the database behind it and getting it live. Every service
          below links to work that&apos;s already shipped.
        </p>
      </Reveal>

      <div className="mt-20">
        {services.map((service) => (
          <Reveal key={service.title}>
            <article className="grid gap-6 border-t border-border py-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted">
                  {service.forWho}
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <ul className="flex flex-col gap-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="text-accent">
                        +
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 font-mono text-xs tracking-widest text-muted">
                    SEE IT IN
                  </span>
                  {service.proof.map((slug) => {
                    const project = projects.find((p) => p.slug === slug)!;
                    return (
                      <Link
                        key={slug}
                        href={`/work/${slug}`}
                        className="rounded-full border border-border px-4 py-1.5 font-mono text-xs tracking-widest transition-colors hover:border-accent hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-16 border-t border-border pt-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-muted">
            HOW IT WORKS
          </h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title}>
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal>
        <Link
          href="/contact"
          className="pill mt-16"
        >
          START A BRIEF
        </Link>
      </Reveal>
    </section>
  );
}
