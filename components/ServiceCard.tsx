import type { ServiceItem } from "@/lib/site";

type ServiceCardProps = {
  service: ServiceItem;
  withBackground?: boolean;
};

export function ServiceCard({ service, withBackground = false }: ServiceCardProps) {
  return (
    <article
      className={`rounded-3xl border border-brand-line p-6 transition hover:-translate-y-1 hover:shadow-card ${
        withBackground ? "bg-white shadow-card" : "bg-brand-cloud"
      }`}
    >
      <div className="inline-flex rounded-2xl bg-white p-3 text-emerald-600 shadow-sm">
        <service.icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display text-xl text-brand-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-brand-slate">{service.description}</p>
    </article>
  );
}
