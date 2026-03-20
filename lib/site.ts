import type { LucideIcon } from "lucide-react";
import {
  BedDouble,
  BriefcaseBusiness,
  Clock3,
  Leaf,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Shirt,
  Sparkles,
  WashingMachine,
} from "lucide-react";

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type BenefitItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProcessStepItem = {
  title: string;
  description: string;
  image: GalleryImage;
};

export const business = {
  name: "Aeo Kleen",
  tagline: "Fresh, Crisp, Kleen Every Time",
  altTagline: "Spotless Pressing on Oron Road",
  address: "109 Oron Road, Uyo, Akwa Ibom State, Nigeria",
  phoneDisplay: "0703 578 8627",
  phoneRaw: "2347035788627",
  phoneHref: "tel:+2347035788627",
  whatsappHref:
    "https://wa.me/2347035788627?text=Hello%20Aeo%20Kleen%2C%20I%20want%20to%20ask%20about%20your%20laundry%20and%20pressing%20services.",
  hoursDisplay: "Mon-Sat 8:00 AM - 6:00 PM | Sunday Closed",
  mapEmbedUrl:
    "https://www.google.com/maps?q=109%20Oron%20Road%2C%20Uyo%2C%20Akwa%20Ibom%20State%2C%20Nigeria&output=embed",
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.pexels.com/photos/6392864/pexels-photo-6392864.jpeg?cs=srgb&dl=pexels-ron-lach-6392864.jpg&fm=jpg",
    alt: "Smiling Black African woman holding freshly arranged clothes in a bright laundry setting",
    title: "Freshly Pressed Ready Wear",
    caption:
      "A confident Black African professional presenting neatly prepared garments with a warm, trustworthy expression.",
  },
  {
    src: "https://images.pexels.com/photos/5331115/pexels-photo-5331115.jpeg?cs=srgb&dl=pexels-ketut-subiyanto-5331115.jpg&fm=jpg",
    alt: "Smiling Black African woman folding clean clothes in a comfortable home-style laundry scene",
    title: "Neat Folded Laundry",
    caption:
      "A clean, approachable visual for wash-and-fold service with Black African representation only.",
  },
  {
    src: "https://images.pexels.com/photos/7219916/pexels-photo-7219916.jpeg?cs=srgb&dl=pexels-thirdman-7219916.jpg&fm=jpg",
    alt: "Black African woman carefully folding clothes into a tidy stack",
    title: "Careful Everyday Handling",
    caption:
      "Ideal for showing dependable laundry care for households, students, and professionals in Uyo.",
  },
  {
    src: "https://images.pexels.com/photos/7269505/pexels-photo-7269505.jpeg?cs=srgb&dl=pexels-thirdman-7269505.jpg&fm=jpg",
    alt: "Black African woman arranging freshly cleaned clothes on a bed",
    title: "Fresh Home Laundry",
    caption:
      "A soft, practical scene that supports wash, fold, and home fabric care messaging.",
  },
  {
    src: "https://images.pexels.com/photos/7641257/pexels-photo-7641257.jpeg?cs=srgb&dl=pexels-antoni-shkraba-7641257.jpg&fm=jpg",
    alt: "Black African man carefully ironing clothing for a crisp finish",
    title: "Expert Pressing",
    caption:
      "A strong pressing and ironing visual that fits corporate wear, uniforms, and event outfits.",
  },
  {
    src: "https://images.pexels.com/photos/33075611/pexels-photo-33075611.jpeg?cs=srgb&dl=pexels-njambi-waithera-33075611.jpg&fm=jpg",
    alt: "Smiling Black African woman in traditional attire indoors",
    title: "Traditional Fabric Care",
    caption:
      "Useful for representing wrappers, aso-oke, and special garments handled with extra care.",
  },
  {
    src: "https://images.pexels.com/photos/14009227/pexels-photo-14009227.jpeg?cs=srgb&dl=pexels-abdullahi-yakubu-14009227.jpg&fm=jpg",
    alt: "Black African woman wearing bright traditional clothing and smiling outdoors",
    title: "Special Occasion Wear",
    caption:
      "A culturally relevant image for premium cleaning and pressing of treasured traditional outfits.",
  },
  {
    src: "https://images.pexels.com/photos/36331465/pexels-photo-36331465.jpeg?cs=srgb&dl=pexels-arabian-photosng-324451492-36331465.jpg&fm=jpg",
    alt: "Black African woman in elegant patterned traditional dress outdoors",
    title: "Care for Signature Looks",
    caption:
      "Great for showing that Aeo Kleen respects the finish and presentation of important garments.",
  },
];

export const homeGalleryImages = galleryImages.slice(0, 6);
export const contactGalleryImages = [
  galleryImages[1],
  galleryImages[2],
  galleryImages[4],
  galleryImages[6],
];

export const homeServiceTeasers: ServiceItem[] = [
  {
    title: "Dry Cleaning",
    description:
      "Professional stain-conscious cleaning for delicate garments, suits, and special fabrics.",
    icon: Sparkles,
  },
  {
    title: "Laundry & Washing",
    description:
      "Fresh, clean wash-and-fold service for daily wear, school uniforms, and family laundry.",
    icon: WashingMachine,
  },
  {
    title: "Expert Pressing",
    description:
      "Sharp ironing and pressing for shirts, trousers, wrappers, and event-ready outfits.",
    icon: Shirt,
  },
  {
    title: "Bedding & Household Items",
    description:
      "Comforters, bed sheets, and other home fabrics cleaned with attention to freshness and finish.",
    icon: BedDouble,
  },
];

export const detailedServices: ServiceItem[] = [
  {
    title: "Dry Cleaning for Delicates",
    description:
      "Careful garment treatment for structured pieces, delicate materials, and items that need a polished professional finish.",
    icon: Sparkles,
  },
  {
    title: "Laundry Wash & Fold",
    description:
      "Reliable wash, dry, and fold service that helps busy homes and professionals keep up with weekly laundry.",
    icon: WashingMachine,
  },
  {
    title: "Expert Pressing & Ironing",
    description:
      "Crisp pressing for office shirts, trousers, uniforms, and event outfits that need to look neat and ready.",
    icon: Shirt,
  },
  {
    title: "Shirt & Corporate Wear Care",
    description:
      "Ideal for bankers, office workers, business owners, and anyone who wants sharp daily workwear.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Traditional Fabric Care",
    description:
      "Thoughtful cleaning and finishing for wrappers, aso-oke, and garments that carry personal or cultural value.",
    icon: Leaf,
  },
  {
    title: "Bedding & Household Items",
    description:
      "Comfortable, fresh-feeling household fabrics including bedsheets, duvet covers, and more.",
    icon: BedDouble,
  },
];

export const benefits: BenefitItem[] = [
  {
    title: "Spotless Results",
    description:
      "Fresh-smelling, clean garments and well-finished ironing help you leave with clothes that feel properly ready to wear.",
    icon: Sparkles,
  },
  {
    title: "Careful Fabric Care",
    description:
      "Special attention for delicate materials, traditional wear, and household fabrics that need a gentler touch.",
    icon: ShieldCheck,
  },
  {
    title: "Fast & Affordable",
    description:
      "A practical neighborhood service for people who need dependable turnaround without turning laundry into a chore.",
    icon: Clock3,
  },
  {
    title: "Trusted in Uyo",
    description:
      "Aeo Kleen is positioned to serve residents, workers, and households looking for quality right on Oron Road.",
    icon: MapPin,
  },
];

export const processSteps: ProcessStepItem[] = [
  {
    title: "Drop-Off",
    description:
      "Bring in your clothing, wrappers, bedding, or office wear and let the team know what needs extra care or urgent attention.",
    image: galleryImages[0],
  },
  {
    title: "Cleaning & Pressing",
    description:
      "Your items are washed, cleaned, handled carefully, and pressed with close attention to fabric quality and finish.",
    image: galleryImages[4],
  },
  {
    title: "Pickup",
    description:
      "Return for neat, fresh, wearable garments that are ready for work, events, family routines, and daily life.",
    image: galleryImages[1],
  },
];

export const serviceHeroImage = galleryImages[4];
export const aboutHeroImage = galleryImages[5];
export const contactHeroImage = galleryImages[2];

export const servicesPageIntro =
  "From a single work shirt to a bundle of household fabrics, Aeo Kleen combines practical laundry care with crisp finishing so customers across Uyo can look presentable without stress.";

export const aboutPillars = [
  {
    title: "Local Convenience",
    description:
      "Right on Oron Road, the business is easy to locate for quick drop-offs, pickups, and same-day schedule planning.",
    icon: MapPin,
  },
  {
    title: "Fresh Presentation",
    description:
      "The focus is not just on cleaning but also on making clothes look tidy, smooth, and ready for real life in Uyo.",
    icon: Sparkles,
  },
  {
    title: "Respect for Fabrics",
    description:
      "From school uniforms to traditional attire, garments are handled with the level of care customers expect from a trusted neighborhood service.",
    icon: ShieldCheck,
  },
  {
    title: "Dependable Routine",
    description:
      "Consistent hours and responsive contact options make Aeo Kleen easy to work into a weekly household or office routine.",
    icon: PackageCheck,
  },
];

export const teamHighlights = [
  {
    src: galleryImages[1].src,
    alt: galleryImages[1].alt,
    title: "Fabric Care Desk",
    caption:
      "A calm, attentive service presence for sorting, fold quality, and handling everyday garments with care.",
  },
  {
    src: galleryImages[4].src,
    alt: galleryImages[4].alt,
    title: "Pressing Station",
    caption:
      "Focused finishing for shirts, trousers, workwear, and special outfits that need a crisp final look.",
  },
  {
    src: galleryImages[2].src,
    alt: galleryImages[2].alt,
    title: "Laundry Preparation",
    caption:
      "An approachable, professional touch that supports dependable weekly laundry service for Uyo households.",
  },
];
