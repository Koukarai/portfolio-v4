import Image from "next/image";
import type { Project } from "@/data/content";

/**
 * A project's cover, filling its positioned parent: its site, or for an app a
 * row of its screens. The big uses all ask for the default sizes, so the browser
 * reuses one download between the reel, the list and the case study.
 */
export default function Cover({
  project,
  eager = false,
  sizes = "100vw",
}: {
  project: Project;
  eager?: boolean;
  sizes?: string;
}) {
  if (project.galleryFrame === "phone") {
    return (
      <span className="flex size-full items-center justify-center gap-[2.5%] bg-[#1c1c1b]">
        {project.gallery.slice(0, 5).map((screen) => (
          <span
            key={screen.src}
            className={`relative h-[72%] ${project.galleryAspect} overflow-hidden rounded-[9%/4.2%]`}
          >
            <Image
              src={screen.src}
              alt=""
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="20vw"
              className="object-cover"
            />
          </span>
        ))}
      </span>
    );
  }
  return (
    <Image
      src={project.image}
      alt=""
      fill
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className="object-cover object-top"
    />
  );
}
