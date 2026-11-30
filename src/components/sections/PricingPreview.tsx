import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { businessConfig, services } from "@/config/business";
import { Price } from "@/components/services/Price";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Price-list style preview: deliberately different from card grids. */
export function PricingPreview() {
  const list = services.filter((s) => s.showOnHome);
  return (
    <section aria-labelledby="pricing-title" className="bg-white py-20 sm:py-28">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="pricing-title"
            eyebrow="Transparent pricing"
            title="Know the price before you message us"
            description="Every service has a clear, fixed fee. No hidden charges — and payment only happens after your service is confirmed."
          />
          <ButtonLink href="/services" className="mt-8">
            View All Services <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-3xl bg-mist-50 ring-1 ring-mist-200">
            <div className="flex items-center justify-between border-b border-mist-200 px-6 py-4">
              <p className="eyebrow text-[0.68rem] text-body">Popular services</p>
              <p className="eyebrow text-[0.68rem] text-body">Fee</p>
            </div>
            <ul className="divide-y divide-mist-200">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="group flex items-center gap-4 px-6 py-5 transition hover:bg-white focus-visible:bg-white"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-semibold text-heading group-hover:text-brand-600">{s.title}</p>
                      <p className="mt-0.5 truncate text-sm">{s.summary}</p>
                    </div>
                    <span aria-hidden className="hidden h-px flex-1 border-t border-dotted border-mist-300 md:block" />
                    <Price price={s.price} size="sm" className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-body">{businessConfig.paymentNote}</p>
        </div>
      </div>
    </section>
  );
}
