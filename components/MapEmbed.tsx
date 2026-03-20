import { business } from "@/lib/site";

export function MapEmbed() {
  return (
    <section className="surface-card overflow-hidden">
      <div className="p-6 sm:p-8">
        <span className="eyebrow">Map</span>
        <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
          Find Aeo Kleen on Oron Road
        </h2>
        <p className="mt-4 text-base leading-7 text-brand-slate">
          Use the embedded map below as a quick location guide for first-time visitors and
          customers coming from around Uyo.
        </p>
      </div>
      <div className="relative h-[340px] sm:h-[420px]">
        <iframe
          title="Map showing Aeo Kleen on Oron Road, Uyo"
          src={business.mapEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
