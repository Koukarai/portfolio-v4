import Link from "next/link";
import WorkReel from "@/components/WorkReel";
import { projects } from "@/data/content";

/**
 * How many projects ride in the reel; more than this and it takes too long to
 * scroll. The first ones in `projects` get the places, so reorder that list to
 * choose what's featured. The rest go in the list below it.
 */
const FEATURED = 8;

export default function Work() {
  const rest = projects.slice(FEATURED);

  return (
    <section>
      <WorkReel projects={projects.slice(0, FEATURED)} />

      {rest.length > 0 && (
        <div className="px-6 pt-32 sm:px-10 lg:px-16 xl:px-24">
          <h2 className="display-2">More work.</h2>
          <ul className="mt-12">
            {rest.map((project) => (
              <li key={project.slug} className="border-t border-border last:border-b">
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid gap-x-8 gap-y-2 py-6 lg:grid-cols-[1fr_1.4fr_4rem] lg:items-baseline"
                >
                  <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <span className="text-muted lg:text-right">{project.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
