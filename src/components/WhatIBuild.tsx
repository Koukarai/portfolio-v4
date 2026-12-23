import Image from "next/image";
import Link from "next/link";
import { projects, services } from "@/data/content";

/** The five services, each linking to its detail on /services. */
export default function WhatIBuild() {
  return (
    <section className="px-6 pt-24 sm:px-10 lg:px-16 xl:px-24">
      <h2 className="mb-12 display-2">
        What I build.
      </h2>
      <ul>
        {services.map((service) => {
          // Hovering a row shows a screen from the first project that proves it.
          const project = projects.find((p) => p.slug === service.proof[0])!;
          return (
            <li key={service.id} className="border-t border-border last:border-b">
              <Link
                href={`/services#${service.id}`}
                className="group grid items-center gap-x-8 gap-y-2 py-7 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_20rem_10rem]"
              >
                <span className="text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-tight tracking-tight transition-[color,translate] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-accent group-focus-visible:text-accent">
                  {service.name}
                </span>
                <span className="text-muted">{service.line}</span>
                <span
                  aria-hidden
                  className="relative hidden h-24 rotate-6 scale-90 overflow-hidden rounded-lg opacity-0 shadow-2xl transition-[opacity,rotate,scale] duration-500 ease-out-expo group-hover:-rotate-3 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:-rotate-3 group-focus-visible:scale-100 group-focus-visible:opacity-100 xl:block"
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
