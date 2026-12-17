import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import type { Project } from "@/data/content";

const pageLink =
  "font-mono text-xs tracking-widest transition-colors hover:text-accent";

export default function Work({
  projects,
  page,
  pageCount,
}: {
  projects: Project[];
  page: number;
  pageCount: number;
}) {
  const href = (n: number) => (n === 1 ? "/work" : `/work?page=${n}`);

  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16 xl:px-24">
      <SectionHeading title="SELECTED WORK" />
      <div>
        {projects.map((project) => (
          <ProjectCard key={project.index} project={project} />
        ))}
      </div>

      {pageCount > 1 && (
        <nav
          aria-label="Pages"
          className="mt-12 flex items-center justify-between gap-6"
        >
          {page > 1 ? (
            <Link href={href(page - 1)} className={pageLink}>
              PREVIOUS
            </Link>
          ) : (
            <span />
          )}
          <span className="font-mono text-xs tracking-widest text-muted">
            PAGE {page} OF {pageCount}
          </span>
          {page < pageCount ? (
            <Link href={href(page + 1)} className={pageLink}>
              NEXT
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </section>
  );
}
