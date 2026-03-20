import Image from "next/image";
import type { GalleryImage } from "@/lib/site";

type GalleryProps = {
  eyebrow: string;
  title: string;
  description: string;
  images: GalleryImage[];
};

export function Gallery({ eyebrow, title, description, images }: GalleryProps) {
  return (
    <section className="bg-brand-cloud py-16 sm:py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-4">{title}</h2>
          <p className="section-copy mt-4">{description}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((image) => (
            <figure key={image.src} className="surface-card overflow-hidden">
              <div className="relative aspect-[4/4.5]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>
              <figcaption className="p-5">
                <p className="text-base font-semibold text-brand-ink">{image.title}</p>
                <p className="mt-2 text-sm leading-6 text-brand-slate">{image.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
