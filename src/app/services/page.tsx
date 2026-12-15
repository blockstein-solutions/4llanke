import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { serviceCategories, services } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { PaymentMethods } from "@/components/contact/PaymentMethods";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "Services & Pricing",
  description:
    "AI training, vibecoding training, AI tasking guidance, Outlier and Handshake AI onboarding guidance, CV preparation and consultations — with transparent prices in KES and USD.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & pricing"
        title="Clear services. Clear prices."
        description={`${services.length} focused services to help you learn AI skills, get onboarded properly, and navigate platform workflows — each with a fixed fee shown upfront.`}
      >
        <nav aria-label="Service categories" className="flex flex-wrap gap-2">
          {serviceCategories.map((c) => (
            <Link
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full bg-white/[0.05] px-4 py-2 text-sm text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
            >
              {c.label}
              <span className="ml-2 font-mono text-xs text-cyan-300">{services.filter((s) => s.category === c.id).length}</span>
            </Link>
          ))}
        </nav>
      </PageHeader>

      <section aria-label="All services" className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page">
          <Disclaimer className="mb-16" />
          <ServicesGrid />
        </div>
      </section>

      <section aria-labelledby="pay-title" className="bg-white py-16 sm:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="pay-title"
              eyebrow="Payment"
              title="Flexible ways to pay"
              description="Pay locally in Kenya or from abroad. You only pay after we’ve discussed your needs and confirmed the service."
            />
            <ButtonLink href="/how-it-works" variant="secondary" className="mt-8">
              How the process works <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            <PaymentMethods />
          </div>
        </div>
      </section>

      <FinalCTA
        title="Not sure which service you need?"
        body="Tell us where you are in your AI freelancing journey and we’ll point you to the right support — or book a one-on-one consultation."
      />
    </>
  );
}
