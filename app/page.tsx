import type { Metadata } from "next";
import { ArrowRight, Clock3, MapPin, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { BenefitCard } from "@/components/BenefitCard";
import { CTASection } from "@/components/CTASection";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { benefits, business, homeGalleryImages, homeServiceTeasers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Laundry & Dry Cleaning in Uyo",
  description:
    "Aeo Kleen keeps clothes, corporate wear, wrappers, bedding, and household fabrics fresh and crisp for residents across Uyo.",
};

const statHighlights = [
  {
    icon: MapPin,
    label: "Conveniently on Oron Road, Uyo",
  },
  {
    icon: Clock3,
    label: business.hoursDisplay,
  },
  {
    icon: Truck,
    label: "Drop off today for careful, quick turnaround",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        badge="Fresh Garment Care in Uyo"
        title="Aeo Kleen Laundry & Dry Cleaning"
        description="Fresh, Crisp, Kleen Every Time. From daily wear and office shirts to wrappers, aso-oke, bedding, and household items, Aeo Kleen gives busy Uyo residents a reliable place to keep fabrics spotless and professionally pressed."
        locationText="Conveniently on Oron Road, Uyo"
        image={homeGalleryImages[0]}
        highlights={statHighlights}
        priority
      />

      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="Popular Services"
          title="Everything you need for a cleaner, sharper wardrobe"
          description="Built for Uyo families, working professionals, students, and households that want dependable garment care without the stress."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {homeServiceTeasers.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-white/80 py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Professional care that feels local, reliable, and easy"
            description="Aeo Kleen is designed for the pace of life on a busy Uyo road: quick drop-offs, careful finishing, and a friendly team that understands the value of looking neat every day."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <div className="surface-card overflow-hidden">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr,0.85fr] lg:p-10">
            <div>
              <span className="eyebrow">Quick Local Advantage</span>
              <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
                Trusted garment care for everyday life in Akwa Ibom
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-brand-slate sm:text-lg">
                Whether you are preparing for work, church, events, school runs, or weekend
                outings, Aeo Kleen helps you stay ready with careful washing, crisp ironing, and
                thoughtful handling of delicate fabrics.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                {
                  icon: Sparkles,
                  title: "Spotless Results",
                  copy: "Pressed shirts, clean hems, fresh bedding, and a polished finish that looks right every time.",
                },
                {
                  icon: ShieldCheck,
                  title: "Fabric Care",
                  copy: "Careful handling for traditional wrappers, aso-oke, delicate pieces, and structured workwear.",
                },
                {
                  icon: ArrowRight,
                  title: "Easy Contact",
                  copy: "Large call and WhatsApp options are available on every page for quick bookings and enquiries.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-line bg-brand-cloud p-5"
                >
                  <div className="inline-flex rounded-2xl bg-brand-sky p-3 text-sky-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-brand-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-slate">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Gallery
        eyebrow="Authentic Gallery"
        title="Black African-focused laundry and fabric care imagery"
        description="Use this gallery section to highlight the clean, trustworthy, community-driven feel of Aeo Kleen with African staff and customers only."
        images={homeGalleryImages}
      />

      <CTASection
        title="Drop Off Today, Fresh Tomorrow"
        description="Need shirts, wrappers, bedding, or office wear cleaned and pressed fast? Aeo Kleen is right on Oron Road and ready to help."
      />
    </>
  );
}
