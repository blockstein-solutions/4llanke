import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Service } from "@/config/business";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Price } from "./Price";

/** Compact card for the homepage featured services. */
export function PricingCard({ service, icon: Icon, index }: { service: Service; icon: LucideIcon; index: number }) {
  return (
    <article className="group relative flex flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-mist-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-950 text-cyan-300 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="font-mono text-xs text-body/70">/{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-6 text-lg font-semibold">
        <Link href={`/services#${service.slug}`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
          {service.title}
        </Link>
      </h3>
      <p className="mt-2 text-[0.92rem] leading-relaxed">{service.summary}</p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <Price price={service.price} />
        <ArrowUpRight className="h-5 w-5 text-body transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-500" aria-hidden />
      </div>
      <div className="relative z-10 mt-5">
        <WhatsAppButton service={service} label={service.cta} variant="secondary" size="sm" className="w-full" />
      </div>
    </article>
  );
}
