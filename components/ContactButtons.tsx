import { MessageCircle, PhoneCall } from "lucide-react";
import { business } from "@/lib/site";

type ContactButtonsProps = {
  className?: string;
};

export function ContactButtons({ className = "" }: ContactButtonsProps) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={business.phoneHref}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-ink transition hover:border-emerald-300 hover:text-emerald-700"
      >
        <PhoneCall className="h-4 w-4" />
        Call {business.phoneDisplay}
      </a>
      <a
        href={business.whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp {business.phoneDisplay}
      </a>
    </div>
  );
}
