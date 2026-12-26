import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { serviceCategories, type Service } from "@/config/business";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { cn } from "@/lib/utils";
import { Price } from "./Price";

/** Full service card used on the Services page. */
export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  const category = serviceCategories.find((c) => c.id === service.category);
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className={cn(
        "group relative flex flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-mist-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift hover:ring-brand-100 sm:p-7",
        service.featured && "ring-brand-500/30",
        className,
      )}
    >
      {service.featured && (
        <span aria-hidden className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
      )}
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-[0.68rem] text-body">{category?.label}</p>
        {service.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[0.7rem] font-semibold text-brand-700 ring-1 ring-brand-100">
            <Sparkles className="h-3 w-3" aria-hidden /> Popular
          </span>
        )}
      </div>

      <h3 id={`${service.slug}-title`} className="mt-4 text-xl font-semibold sm:text-[1.35rem]">
        <Link href={`/services/${service.slug}`} className="hover:text-brand-600">
          {service.title}
        </Link>
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed">{service.description}</p>

      {service.includes && (
        <ul className="mt-5 grid gap-2 text-[0.9rem]">
          {service.includes.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
              <span className="text-heading/80">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {service.notes && (
        <div className="mt-5 space-y-2 rounded-2xl bg-mist-50 p-4 text-[0.82rem] leading-relaxed ring-1 ring-mist-200">
          {service.notes.map((n) => (
            <p key={n} className="flex gap-2">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-600" aria-hidden />
              <span>{n}</span>
            </p>
          ))}
        </div>
      )}

      <div className="mt-auto pt-7">
        <div className="flex items-end justify-between gap-3 border-t border-dashed border-mist-300 pt-5">
          <div>
            <p className="text-xs text-body">Service fee</p>
            <Price price={service.price} size="lg" />
          </div>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 pb-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Full details<span className="sr-only"> about {service.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <WhatsAppButton
          service={service}
          label={service.cta}
          variant="primary"
          className="mt-4 w-full whitespace-normal text-center"
        />
      </div>
    </article>
  );
}
