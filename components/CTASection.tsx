import { ContactButtons } from "@/components/ContactButtons";

type CTASectionProps = {
  title: string;
  description: string;
};

export function CTASection({ title, description }: CTASectionProps) {
  return (
    <section className="section-shell py-16 sm:py-20">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-ink via-slate-900 to-emerald-900 px-6 py-10 text-white shadow-card sm:px-8 sm:py-12 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1fr,auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200">
              Ready To Book?
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-200">{description}</p>
          </div>
          <div>
            <ContactButtons />
          </div>
        </div>
      </div>
    </section>
  );
}
