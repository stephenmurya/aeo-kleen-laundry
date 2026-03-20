import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { ProcessStep } from "@/components/ProcessStep";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import {
  business,
  detailedServices,
  processSteps,
  serviceHeroImage,
  servicesPageIntro,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Laundry Services",
  description:
    "Explore Aeo Kleen's dry cleaning, wash and fold, pressing, fabric care, and household item cleaning services in Uyo.",
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        badge="Services"
        title="Laundry, dry cleaning, and expert pressing for every busy week"
        description={servicesPageIntro}
        locationText={business.address}
        image={serviceHeroImage}
      />

      <section className="section-shell py-16 sm:py-20">
        <SectionHeading
          eyebrow="What We Handle"
          title="Professional garment care across six core service areas"
          description="Each service is designed to keep your clothes crisp, your fabrics protected, and your schedule moving without hassle."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {detailedServices.map((service) => (
            <ServiceCard key={service.title} service={service} withBackground />
          ))}
        </div>
      </section>

      <section className="bg-brand-cloud py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Simple Process"
            title="Drop-off, careful cleaning, and easy pickup"
            description="A straightforward three-step process helps customers on Oron Road get dependable garment care without wasting time."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.title} step={step} index={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need shirts, wrappers, or bedding handled carefully?"
        description="Speak with Aeo Kleen for fast drop-off, pressing, and garment care tailored to the way Uyo residents dress and live."
      />
    </>
  );
}
