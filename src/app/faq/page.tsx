import { allFaqs, faqGroups } from "@/config/faq";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = pageMetadata({
  title: "FAQ: AI Training, Onboarding & M-Pesa",
  description:
    "Direct answers on joining AI training platforms from Kenya, onboarding, assessments, CVs, prices and M-Pesa payments, from 4LLANKE in Nairobi.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Straight answers about platforms, onboarding, assessments, CVs and payments. Platform rules were last checked on 26 December 2026."
      >
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]}
        />
      </PageHeader>
      <div className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page space-y-14">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <h2 id={`${g.id}-title`} className="text-2xl font-semibold lg:col-span-4">
                {g.title}
              </h2>
              <div className="lg:col-span-8">
                <FAQAccordion items={g.items} defaultOpen={null} />
              </div>
            </section>
          ))}
          <Disclaimer />
        </div>
      </div>
      <FinalCTA title="Still have a question?" body="Send it to us before you pay for anything. We will give you a straight answer." />
      <JsonLd data={faqJsonLd(allFaqs)} />
    </>
  );
}
