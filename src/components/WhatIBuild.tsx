import Link from "next/link";
import Cover from "@/components/Cover";
import Swipe from "@/components/Swipe";
import { projects, services } from "@/data/content";

/** The five services, each linking to its detail on /services. */
export default function WhatIBuild() {
  return (
    <section className="px-6 pt-24 sm:px-10 lg:px-16 xl:px-24">
      <h2 className="mb-12 display-2">
        What I build.
      </h2>
      <Swipe>
        {services.map((service) => {
          // A screen from the first project that proves it: always there on phones,
          // on hover on wide screens.
          const project = projects.find((p) => p.slug === service.proof[0])!;
          return (
            <li key={service.id} className="border-border max-[60rem]:w-[min(80%,24rem)] min-[60rem]:border-t min-[60rem]:last:border-b">
              <Link
                href={`/services#${service.id}`}
                className="group grid items-center gap-x-8 gap-y-2 min-[60rem]:py-7 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_20rem_10rem]"
              >
                <span className="text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-tight tracking-tight transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-accent group-focus-visible:text-accent">
                  {service.name}
                </span>
                <span className="text-muted">{service.line}</span>
                <span
                  aria-hidden
                  className="relative overflow-hidden bg-surface max-[60rem]:order-first max-[60rem]:mb-3 max-[60rem]:aspect-[4/3] max-[60rem]:rounded-xl min-[60rem]:hidden xl:block xl:h-24 xl:rotate-6 xl:scale-90 xl:rounded-lg xl:opacity-0 xl:shadow-2xl xl:transition-[opacity,rotate,scale] xl:duration-500 xl:ease-out-expo xl:group-hover:-rotate-3 xl:group-hover:scale-100 xl:group-hover:opacity-100 xl:group-focus-visible:-rotate-3 xl:group-focus-visible:scale-100 xl:group-focus-visible:opacity-100"
                >
                  <Cover project={project} sizes="(min-width: 60rem) 160px, 100vw" />
                </span>
              </Link>
            </li>
          );
        })}
      </Swipe>
    </section>
  );
}
