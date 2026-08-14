import Image from "next/image";
import { brand, galleryImages } from "../../lib/content";

export const metadata = {
  title: `Gallery | ${brand.name}`,
  description: "Pretty posters and moments from Vivacious events.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff5f8] to-[var(--cream)] pt-24">
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--pink-hot)]">
          Gallery
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[var(--pink-deep)] md:text-5xl">
          Pretty frames & posters
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[var(--ink-muted)]">
          A soft lookbook of stages, florals, and party glow — display only.
        </p>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((img) => (
            <figure
              key={img.src}
              className="mb-4 break-inside-avoid overflow-hidden rounded-[1.5rem] ring-2 ring-pink-100"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <figcaption className="bg-white/80 px-4 py-3 text-sm font-semibold text-[var(--pink-deep)] backdrop-blur">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
