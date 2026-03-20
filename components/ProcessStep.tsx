import Image from "next/image";
import type { ProcessStepItem } from "@/lib/site";

type ProcessStepProps = {
  step: ProcessStepItem;
  index: number;
};

export function ProcessStep({ step, index }: ProcessStepProps) {
  return (
    <article className="surface-card overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image
          src={step.image.src}
          alt={step.image.alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
        <div className="absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/92 text-lg font-bold text-brand-ink">
          {index}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-brand-ink">{step.title}</h3>
        <p className="mt-3 text-sm leading-7 text-brand-slate">{step.description}</p>
      </div>
    </article>
  );
}
