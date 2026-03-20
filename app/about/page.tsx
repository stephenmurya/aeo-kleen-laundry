import type { Metadata } from "next";
import Image from "next/image";
import { Clock3, MapPin, ShieldCheck } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutHeroImage, aboutPillars, business, teamHighlights } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Aeo Kleen",
  description:
    "Learn about Aeo Kleen's reliable neighborhood laundry and dry cleaning service on Oron Road, Uyo.",
};

const aboutHighlights = [
  {
    icon: MapPin,
    label: business.address,
  },
  {
    icon: Clock3,
    label: business.hoursDisplay,
  },
  {
    icon: ShieldCheck,
    label: "Careful cleaning for everyday and special fabrics",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        badge="About Aeo Kleen"
        title="Your neighborhood laundry and dry cleaning spot in Uyo"
        description="Aeo Kleen is your go-to neighborhood laundry and dry cleaning spot at 109 Oron Road, Uyo. We provide professional pressing and cleaning with care for all your clothes, from daily wear to special fabrics, serving the Akwa Ibom community with reliability and quality."
        locationText="Serving Uyo residents, families, and professionals"
        image={aboutHeroImage}
        highlights={aboutHighlights}
      />

      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Why We Matter"
          title="Careful finishing with local pride and practical convenience"
          description="Aeo Kleen is built around everyday trust: respectful service, neatly finished clothes, and easy access for customers moving through Oron Road and the wider Uyo area."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {aboutPillars.map((pillar) => (
            <div key={pillar.title} className="surface-card p-6">
              <div className="inline-flex rounded-2xl bg-brand-mint p-3 text-emerald-600">
                <pillar.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl text-brand-ink">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-6 text-brand-slate">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/90 py-16 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="surface-card p-6 sm:p-8">
            <span className="eyebrow">Location & Hours</span>
            <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
              Easy to find, easy to trust
            </h2>
            <div className="mt-6 space-y-5 text-brand-slate">
              <div className="rounded-2xl border border-brand-line bg-brand-cloud p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Address
                </p>
                <p className="mt-2 text-lg font-medium text-brand-ink">{business.address}</p>
              </div>
              <div className="rounded-2xl border border-brand-line bg-brand-cloud p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
                  Opening Hours
                </p>
                <p className="mt-2 text-lg font-medium text-brand-ink">{business.hoursDisplay}</p>
              </div>
              <div className="rounded-2xl border border-brand-line bg-brand-cloud p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">
                  Best For
                </p>
                <p className="mt-2 text-base leading-7 text-brand-slate">
                  Everyday wear, office shirts, school uniforms, wrappers, aso-oke, bedding, and
                  household fabrics that need a fresh finish.
                </p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Team Feel"
              title="A professional, approachable service experience"
              description="This section uses Black African-focused imagery to help Aeo Kleen feel familiar, trustworthy, and community rooted while still looking polished and modern."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {teamHighlights.map((member) => (
                <article key={member.title} className="surface-card overflow-hidden">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={member.src}
                      alt={member.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl text-brand-ink">{member.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-brand-slate">{member.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Fresh, crisp garment care is just one call away"
        description="If you want a dependable neighborhood laundry service in Uyo that understands both everyday wear and special fabrics, Aeo Kleen is ready."
      />
    </>
  );
}
