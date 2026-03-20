import { MessageCircle } from "lucide-react";

type FloatingWhatsAppButtonProps = {
  phone: string;
};

export function FloatingWhatsAppButton({ phone }: FloatingWhatsAppButtonProps) {
  return (
    <a
      href={`https://wa.me/${phone}?text=Hello%20Aeo%20Kleen%2C%20I%20would%20like%20to%20make%20an%20enquiry.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Aeo Kleen on WhatsApp"
      className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-card transition hover:bg-emerald-600 md:bottom-6 md:right-6"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
