import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Navbar } from "@/components/Navbar";
import { StructuredData } from "@/components/StructuredData";
import { business } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Aeo Kleen | Laundry & Dry Cleaning in Uyo",
    template: "%s | Aeo Kleen",
  },
  description:
    "Aeo Kleen delivers reliable laundry, dry cleaning, and expert pressing at 109 Oron Road, Uyo. Call or WhatsApp 0703 578 8627 for fresh, crisp garment care.",
  keywords: [
    "laundry in Uyo",
    "dry cleaning Uyo",
    "pressing service Oron Road",
    "Aeo Kleen",
    "Akwa Ibom laundry service",
  ],
  openGraph: {
    title: "Aeo Kleen Laundry & Dry Cleaning",
    description:
      "Fresh, Crisp, Kleen Every Time. Laundry, dry cleaning, pressing, and fabric care for Uyo families and professionals.",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aeo Kleen Laundry & Dry Cleaning",
    description:
      "Reliable laundry, dry cleaning, and pressing service on Oron Road, Uyo.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans text-brand-ink`}>
        <StructuredData />
        <div className="relative min-h-screen overflow-x-clip">
          <div className="absolute inset-x-0 top-0 -z-10 h-[460px] bg-hero-fade" />
          <Navbar />
          <main className="pb-24 md:pb-0">{children}</main>
          <Footer />
          <FloatingWhatsAppButton phone={business.phoneRaw} />
          <MobileStickyBar />
        </div>
      </body>
    </html>
  );
}
