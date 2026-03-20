import { business } from "@/lib/site";

export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    name: business.name,
    description:
      "Reliable laundry, dry cleaning, pressing, and fabric care service on Oron Road, Uyo.",
    telephone: business.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "109 Oron Road",
      addressLocality: "Uyo",
      addressRegion: "Akwa Ibom State",
      addressCountry: "NG",
    },
    openingHours: "Mo-Sa 08:00-18:00",
    areaServed: "Uyo, Akwa Ibom State",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
