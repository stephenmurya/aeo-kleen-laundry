import type { Metadata } from "next";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { ContactButtons } from "@/components/ContactButtons";
import { ContactForm } from "@/components/ContactForm";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { MapEmbed } from "@/components/MapEmbed";
import { business, contactGalleryImages, contactHeroImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Aeo Kleen",
  description:
    "Visit, call, or WhatsApp Aeo Kleen at 109 Oron Road, Uyo for laundry, dry cleaning, pressing, and fabric care services.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        badge="Contact"
        title="Reach Aeo Kleen quickly for drop-off, pickup, or garment care enquiries"
        description="Call or WhatsApp for pressing, laundry, dry cleaning, fabric care, and household item cleaning. Aeo Kleen is positioned right on Oron Road for convenient access across Uyo."
        locationText={business.address}
        image={contactHeroImage}
      />

      <section className="section-shell py-16 sm:py-20">
        <div className="grid gap-8 xl:grid-cols-[0.92fr,1.08fr]">
          <div className="space-y-6">
            <div className="surface-card p-6 sm:p-8">
              <span className="eyebrow">Visit or Call</span>
              <h2 className="mt-4 font-display text-3xl leading-tight text-brand-ink">
                Laundry help right where you need it
              </h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cloud p-4">
                  <div className="rounded-2xl bg-brand-mint p-3 text-emerald-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                      Address
                    </p>
                    <p className="mt-1 text-base leading-7 text-brand-slate">{business.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cloud p-4">
                  <div className="rounded-2xl bg-brand-sky p-3 text-sky-600">
                    <Clock3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
                      Hours
                    </p>
                    <p className="mt-1 text-base leading-7 text-brand-slate">
                      {business.hoursDisplay}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cloud p-4">
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">
                      Phone
                    </p>
                    <a
                      href={business.phoneHref}
                      className="mt-1 inline-block text-lg font-semibold text-brand-ink transition hover:text-emerald-600"
                    >
                      {business.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <ContactButtons className="w-full" />
              </div>
              <div className="mt-6 rounded-2xl border border-dashed border-emerald-200 bg-brand-mint p-4 text-sm leading-6 text-emerald-800">
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>
                    WhatsApp is ideal for quick questions, directions, turnaround checks, and
                    letting the team know you are on the way from around Uyo.
                  </p>
                </div>
              </div>
            </div>

            <MapEmbed />
          </div>

          <ContactForm />
        </div>
      </section>

      <Gallery
        eyebrow="Customer Experience"
        title="Warm, trustworthy service imagery for the contact page"
        description="Keep the contact page personal and welcoming with Black African customers and staff represented throughout."
        images={contactGalleryImages}
      />

      <CTASection
        title="Call or WhatsApp 0703 578 8627 Now"
        description="Need a quick answer before heading over? Reach out now and get your laundry sorted with confidence."
      />
    </>
  );
}
