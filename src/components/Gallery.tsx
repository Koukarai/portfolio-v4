import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { GalleryImage } from "@/data/content";

const SIZES = "(min-width: 768px) 25vw, 50vw";

/**
 * Bezel drawn in CSS rather than baked into the screenshots, so raw captures
 * can be dropped straight in. Percentage radii and offsets keep the bezel and
 * the island proportional as the grid column resizes.
 */
export function PhoneFrame({
  image,
  aspect,
}: {
  image: GalleryImage;
  aspect: string;
}) {
  return (
    <div className="rounded-[12%/5.5%] bg-[#0b0b0b] p-[3.5%] ring-1 ring-white/10">
      <div
        className={`relative ${aspect} overflow-hidden rounded-[9.5%/4.4%] bg-white`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          unoptimized
          sizes={SIZES}
          className="object-cover"
        />
        <span
          aria-hidden
          className="absolute left-1/2 top-[1.6%] h-[1.9%] w-[27%] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}

export default function Gallery({
  images,
  aspect = "aspect-[2/1]",
  frame,
}: {
  images: GalleryImage[];
  aspect?: string;
  frame?: "phone";
}) {
  const phones = frame === "phone";

  return (
    <div
      className={`grid gap-x-6 gap-y-10 ${phones ? "grid-cols-2 md:grid-cols-4" : "md:grid-cols-2"}`}
    >
      {images.map((image, i) => {
        // An odd one out leads at full width; the rest pair up.
        const wide = !phones && images.length % 2 === 1 && i === 0;
        return (
          <Reveal key={image.src} className={wide ? "md:col-span-2" : undefined}>
            <figure>
              {phones ? (
                <PhoneFrame image={image} aspect={aspect} />
              ) : (
                <div
                  className={`relative ${aspect} overflow-hidden rounded-2xl bg-surface`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    className="object-cover object-top"
                  />
                </div>
              )}
              {/* The alt text already says this to a screen reader. */}
              <figcaption aria-hidden className="mt-3 text-sm text-muted">
                {image.alt}
              </figcaption>
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
