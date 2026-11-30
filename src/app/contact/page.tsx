import { Suspense } from "react";
import { contactFaqs } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { PaymentMethods } from "@/components/contact/PaymentMethods";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Disclaimer } from "@/components/shared/Disclaimer";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact 4LLANKE about AI training, platform onboarding guidance, AI tasking guidance, CV preparation or sponsoring a service for a relative in Kenya.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk about the support you need"
        description="Tell us what you’re working on — for yourself or someone you’re sponsoring — and we’ll explain the requirements and next steps."
      />

      <section className="bg-mist-50 py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside aria-labelledby="channels-title" className="on-dark relative overflow-hidden rounded-3xl bg-ink-950 p-6 sm:p-8 lg:col-span-5">
            <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 id="channels-title" className="text-xl font-semibold text-white">
                Reach us directly
              </h2>
              <p className="mt-2 mb-8 text-sm text-slate-400">WhatsApp is the fastest way to reach us.</p>
              <ContactChannels />
            </div>
          </aside>

          <div id="inquiry" className="lg:col-span-7">
            <h2 className="sr-only">Contact form</h2>
            <Suspense fallback={<div className="h-[42rem] rounded-3xl bg-white ring-1 ring-mist-200" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section aria-labelledby="payments-title" className="bg-white py-16 sm:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="payments-title"
              eyebrow="Payment methods"
              title="How payment works"
              description="We accept M-Pesa, M-Pesa Till, bank transfer and cryptocurrency — convenient both in Kenya and from abroad."
            />
          </div>
          <div className="lg:col-span-7">
            <PaymentMethods />
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-faq-title" className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="contact-faq-title" eyebrow="Before you write" title="Frequently asked contact questions" />
          </div>
          <div className="space-y-6 lg:col-span-7">
            <FAQAccordion items={contactFaqs} defaultOpen={null} />
            <Disclaimer />
          </div>
        </div>
      </section>
    </>
  );
}
