import type { ComponentType } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { ContactButtons } from "@/components/ContactButtons";
import type { GalleryImage } from "@/lib/site";

type Highlight = {
  icon: ComponentType<{ className?: string }>;
  label: string;
};

type HeroProps = {
  badge: string;
  title: string;
  description: string;
  locationText: string;
  image: GalleryImage;
  highlights?: Highlight[];
  priority?: boolean;
};

export function Hero({
  badge,
  title,
  description,
  locationText,
  image,
  highlights = [],
  priority = false,
}: HeroProps) {
  return (
    <section className="section-shell py-10 sm:py-14 lg:py-16">
      <div className="surface-card overflow-hidden">
        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:p-10 xl:p-12">
          <div>
            <span className="eyebrow">{badge}</span>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-brand-ink sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-brand-slate sm:text-lg">
              {description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-sky px-4 py-2 text-sm font-semibold text-sky-700">
              <MapPin className="h-4 w-4" />
              {locationText}
            </div>
            <div className="mt-6">
              <ContactButtons />
            </div>
            {highlights.length > 0 && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-2xl border border-brand-line bg-brand-cloud px-4 py-4"
                  >
                    <div className="inline-flex rounded-2xl bg-white p-2 text-emerald-600">
                      <highlight.icon className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-brand-slate">{highlight.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] bg-brand-cloud">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={priority}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent p-6">
                <p className="max-w-sm text-sm leading-6 text-white">{image.caption}</p>
              </div>
            </div>
            <div className="absolute -bottom-4 left-4 right-4 rounded-3xl border border-white/70 bg-white/92 p-4 shadow-card backdrop-blur sm:left-auto sm:right-6 sm:w-72">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Signature Promise
              </p>
              <p className="mt-2 text-sm leading-6 text-brand-slate">
                Fresh finishing, careful fabric handling, and dependable service for busy Uyo
                households.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
