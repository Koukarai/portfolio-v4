import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfter from "@/components/BeforeAfter";
import Cover from "@/components/Cover";
import Gallery from "@/components/Gallery";
import Story, { type Chapter } from "@/components/Story";
import { TestimonialFigure } from "@/components/Testimonials";
import { projects, STUDY_START, testimonials } from "@/data/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} | Terrence`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    // Without these a shared case study link falls back to the site-wide card,
    // so every project previews identically.
    openGraph: {
      title,
      description: project.description,
      url: `/work/${project.slug}`,
      type: "article",
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const study = project.study;
  const phoneAspect =
    project.galleryFrame === "phone" ? project.galleryAspect : undefined;
  // Only the terms this project actually filled in, so a partial study never
  // renders an empty definition.
  const meta: [string, string][] = (
    [
      ["Type", project.category],
      ["Role", study?.role],
      ["Timeline", study?.timeline],
      ["Status", study?.status],
      ["Built with", project.tools.join(", ")],
    ] as [string, string | undefined][]
  ).filter((entry): entry is [string, string] => Boolean(entry[1]));

  const chapters: Chapter[] = [
    ...(study?.problem?.length
      ? [{ heading: STUDY_START, body: study.problem }]
      : []),
    ...(study?.sections ?? []),
  ].map((section, i) => {
    const screens = project.gallery.filter((g) => g.chapter === section.heading);
    // The story never opens beside an empty space.
    if (i === 0 && screens.length === 0) screens.push(project.gallery[0]);
    return { ...section, screens };
  });

  // Whatever no chapter claimed, less the cover that opens the page.
  const shown = new Set(chapters.flatMap((c) => c.screens));
  const leftover = project.gallery.filter(
    (g) => !shown.has(g) && g.src !== project.image,
  );

  // Quotes about this specific project. On the page that makes the claim they
  // corroborate, they carry more weight than they do on the homepage.
  const projectTestimonials = testimonials.filter(
    (testimonial) => testimonial.project === project.slug,
  );

  // Label the button with the domain rather than "Visit live site". It reads
  // consistently across projects and, for the one that hasn't launched, it
  // says where the link goes instead of promising a running product.
  const liveHost = project.liveUrl
    ? new URL(project.liveUrl).host.replace(/^www\./, "")
    : null;

  const gutter = "px-6 sm:px-10 lg:px-16 xl:px-24";

  return (
    <article className="overflow-x-clip">
      <header className={`${gutter} pt-16 lg:pt-12`}>
        {/* Sized to the longest name, "Highend Escapes", on one line. */}
        <h1 className="text-[clamp(3rem,11.5vw,12rem)] font-medium leading-[0.9] tracking-[-0.05em]">
          {project.title}
        </h1>
        <div className="mt-8 flex flex-col items-start gap-6 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-[44ch] text-xl leading-relaxed">{project.description}</p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-solid shrink-0"
            >
              Visit {liveHost}
            </a>
          )}
        </div>
      </header>

      <div className="mt-12 px-2 perspective-[1400px]">
        <div className="study-rise relative aspect-[2/1] overflow-hidden rounded-2xl bg-surface">
          <Cover project={project} eager />
        </div>
      </div>

      <div className={`${gutter} grid gap-16 py-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:py-40`}>
        <p className="max-w-[34em] text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.35] tracking-[-0.01em]">
          {project.caseStudy}
        </p>
        <dl className="self-start">
          {meta.map(([term, value]) => (
            <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-2">
              <dt className="text-muted">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {study?.results && (
        <dl className={gutter}>
          {study.results.map((result) => (
            <div
              key={result.label}
              className="flex flex-col-reverse gap-x-10 gap-y-2 border-t border-border py-6 last:border-b lg:flex-row-reverse lg:items-baseline lg:justify-between"
            >
              <dt className="text-lg text-muted lg:w-[20em] lg:shrink-0">{result.label}</dt>
              <dd className="text-[clamp(2.25rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.04em]">
                {result.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {chapters.length > 0 && (
        <div className="mt-16 lg:mt-24">
          <Story chapters={chapters} phoneAspect={phoneAspect} />
        </div>
      )}

      {study?.beforeAfter && (
        <div className={`${gutter} py-20`}>
          <BeforeAfter {...study.beforeAfter} />
        </div>
      )}

      {leftover.length > 0 && (
        <div className={`${gutter} py-20`}>
          <Gallery images={leftover} aspect={project.galleryAspect} frame={project.galleryFrame} />
        </div>
      )}

      {projectTestimonials.length > 0 && (
        <div className={`${gutter} flex flex-col gap-20 py-24 lg:py-32`}>
          {projectTestimonials.map((testimonial) => (
            <TestimonialFigure key={testimonial.quote} testimonial={testimonial} />
          ))}
        </div>
      )}

      {/* The next project waits in the pose this one opened in. The footer's own
          margin is cancelled so its screen rises from the footer's edge. */}
      <nav aria-label="More work" className="-mb-24 border-t border-border pt-16">
        <div className={`${gutter} flex items-baseline justify-between text-lg`}>
          <span className="text-muted">Next project</span>
          <Link href="/work" className="underline decoration-border transition-colors hover:text-accent hover:decoration-accent">
            All the work
          </Link>
        </div>
        <Link href={`/work/${next.slug}`} className="group mt-6 block">
          <span className={`${gutter} block text-[clamp(3rem,11.5vw,12rem)] font-medium leading-[0.95] tracking-[-0.05em] transition-colors duration-300 group-hover:text-accent`}>
            {next.title}
          </span>
          <span className="mt-10 block h-[24vw] overflow-hidden px-[8vw] perspective-[1400px]">
            <span className="relative block aspect-[2/1] origin-top rotate-x-[18deg] overflow-hidden rounded-2xl bg-surface transition-transform duration-700 ease-out-expo group-hover:rotate-x-0">
              <Cover project={next} />
            </span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
