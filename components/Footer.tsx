import Link from "next/link";
import { Clock3, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { ContactButtons } from "@/components/ContactButtons";
import { business, navigationLinks } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-brand-line bg-brand-cloud">
      <div className="section-shell py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.25fr,0.75fr,0.75fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-cyan text-lg font-bold text-white shadow-soft">
                AK
              </div>
              <div>
                <h2 className="font-display text-2xl text-brand-ink">Aeo Kleen</h2>
                <p className="text-sm text-brand-slate">{business.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-brand-slate">
              Reliable laundry, dry cleaning, pressing, and fabric care for Uyo residents who want
              clean, crisp clothes without stress. Located right on Oron Road for quick access.
            </p>
            <div className="mt-6">
              <ContactButtons />
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg text-brand-ink">Quick Links</h3>
            <nav className="mt-4 grid gap-3 text-sm text-brand-slate">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-emerald-600"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-display text-lg text-brand-ink">Visit & Contact</h3>
            <div className="mt-4 space-y-4 text-sm leading-7 text-brand-slate">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{business.address}</span>
              </div>
              <div className="flex gap-3">
                <Clock3 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                <span>{business.hoursDisplay}</span>
              </div>
              <div className="flex gap-3">
                <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-slate-700" />
                <a href={business.phoneHref} className="transition hover:text-emerald-600">
                  {business.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3">
                <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-emerald-600"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-line pt-6 text-sm text-brand-slate">
          <p>
            © {new Date().getFullYear()} Aeo Kleen. Fresh, Crisp, Kleen Every Time.
          </p>
        </div>
      </div>
    </footer>
  );
}
