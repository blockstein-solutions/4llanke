import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { businessConfig, serviceCategories, services } from "@/config/business";
import { getGuides } from "@/content/guides";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";
import { PaymentMethods } from "@/components/contact/PaymentMethods";
import { GuideCard } from "@/components/guides/GuideCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HowItWorksCompact } from "@/components/sections/HowItWorksSteps";
import { Price } from "@/components/services/Price";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHeader } from "@/components/shared/PageHeader";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata({ title: s.page.title, description: s.page.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const category = serviceCategories.find((c) => c.id === service.category);
  const gets = service.page.gets ?? service.includes ?? [];
  const guides = getGuides(service.page.guides);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader eyebrow={category?.label ?? "Services"} title={service.page.heading} description={service.summary}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]}
        />
      </PageHeader>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">What you get</h2>
              <p className="mt-4 leading-relaxed">{service.description}</p>
              {gets.length > 0 && (
              <ul className="mt-6 grid gap-3">
                {gets.map((g) => (
                  <li key={g} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                    <span className="text-heading/85">{g}</span>
                  </li>
                ))}
              </ul>
              )}
            </div>

            {service.page.suits && (
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Who it suits</h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed">
                {service.page.suits.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            )}

            {service.page.eligibilityNotice && (
              <div className="rounded-3xl bg-brand-50 p-6 ring-1 ring-brand-100">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  <MapPin className="h-5 w-5 shrink-0 text-brand-500" aria-hidden /> Check your country first
                </h2>
                <p className="mt-3 leading-relaxed">
                  Each platform decides which countries it accepts. When we checked on 26 December 2026, Outlier did not list Kenya among the
                  countries people may work from, and Handshake AI was open to people with US work authorization, with other countries by
                  invitation only. Ask us before paying and we will tell you whether this service makes sense for where you live.
                </p>
                <Link
                  href="/guides/best-ai-training-platforms-kenya"
                  className="mt-3 inline-block font-semibold text-brand-600 underline underline-offset-4"
                >
                  See which platforms accept Kenya
                </Link>
              </div>
            )}

            {service.notes && (
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">Before you book</h2>
                <ul className="mt-5 space-y-3">
                  {service.notes.map((n) => (
                    <li key={n} className="flex gap-3 leading-relaxed">
                      <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-ink-600" aria-hidden /> {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside aria-label="Price and booking" className="lg:col-span-5">
            <div className="rounded-3xl bg-mist-50 p-6 ring-1 ring-mist-200 sm:p-8 lg:sticky lg:top-28">
              <p className="text-sm">Service fee</p>
              <Price price={service.price} size="lg" className="mt-1" />
              <p className="mt-4 text-sm leading-relaxed">
                {businessConfig.paymentNote} In Kenya you can pay by M-Pesa. From abroad, use bank transfer or cryptocurrency.
              </p>
              <WhatsAppButton service={service} label={service.cta} variant="primary" className="mt-6 w-full" />
              <ButtonLink href={`/contact?service=${service.slug}#inquiry`} variant="secondary" className="mt-3 w-full">
                Use the contact form
              </ButtonLink>
              <p className="mt-4 text-xs leading-relaxed">We never ask for platform passwords, login codes or M-Pesa PINs.</p>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="book-title" className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading id="book-title" eyebrow="Booking" title="How booking works" />
          <div className="mt-12">
            <HowItWorksCompact />
          </div>
        </div>
      </section>

      <section aria-labelledby="pay-title" className="bg-white py-16 sm:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="pay-title"
              eyebrow="Payment"
              title={`Paying ${formatPrice(service.price)}`}
              description="You pay only after we have discussed your needs and confirmed the service."
            />
          </div>
          <div className="lg:col-span-7">
            <PaymentMethods />
          </div>
        </div>
      </section>

      <section aria-labelledby="guides-title" className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading id="guides-title" eyebrow="Guides" title="Read before you book" />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} as="h3" />
              </li>
            ))}
          </ul>
          <h2 className="mt-16 text-xl font-semibold">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-heading ring-1 ring-mist-300 hover:text-brand-600 hover:ring-brand-400"
                >
                  {s.title} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Disclaimer className="mt-12" />
        </div>
      </section>

      <FinalCTA
        title="Not sure this is the right service?"
        body="Tell us where you live, what you have tried and what you want to do. We will tell you plainly whether we can help."
      />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
