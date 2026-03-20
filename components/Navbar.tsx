"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { business, navigationLinks } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur">
      <div className="section-shell">
        <div className="flex min-h-[78px] items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-cyan text-lg font-bold text-white shadow-soft">
                AK
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-brand-ink">Aeo Kleen</p>
                <p className="text-xs uppercase tracking-[0.22em] text-brand-slate">
                  Oron Road, Uyo
                </p>
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigationLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-brand-mint text-emerald-700"
                      : "text-brand-slate hover:bg-brand-cloud hover:text-brand-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-brand-line px-4 py-2 text-sm font-semibold text-brand-ink transition hover:border-emerald-300 hover:text-emerald-700"
            >
              <PhoneCall className="h-4 w-4" />
              Call
            </a>
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="inline-flex rounded-2xl border border-brand-line p-3 text-brand-ink lg:hidden"
            onClick={() => setIsOpen((current) => !current)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-brand-line py-4 lg:hidden">
            <nav className="grid gap-2">
              {navigationLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-brand-mint text-emerald-700"
                        : "bg-white text-brand-slate hover:bg-brand-cloud hover:text-brand-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 grid gap-3">
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-line px-4 py-3 text-sm font-semibold text-brand-ink"
              >
                <PhoneCall className="h-4 w-4" />
                Call {business.phoneDisplay}
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-green px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
