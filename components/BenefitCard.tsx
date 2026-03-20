import type { BenefitItem } from "@/lib/site";

type BenefitCardProps = {
  benefit: BenefitItem;
};

export function BenefitCard({ benefit }: BenefitCardProps) {
  return (
    <article className="surface-card p-6">
      <div className="inline-flex rounded-2xl bg-brand-mint p-3 text-emerald-600">
        <benefit.icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display text-xl text-brand-ink">{benefit.title}</h3>
      <p className="mt-3 text-sm leading-7 text-brand-slate">{benefit.description}</p>
    </article>
  );
}
