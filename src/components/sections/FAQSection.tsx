import { faqs } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { FAQAccordion } from "./FAQAccordion";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist-50 py-20 sm:py-28">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title="Honest answers to common questions"
              description="If your question isn’t here, ask us directly — we’ll give you a straight answer."
            />
            <WhatsAppButton label="Ask a Question" fallbackLabel="Ask a Question" variant="secondary" className="mt-8" />
          </div>
        </div>
        <div className="lg:col-span-8">
          <FAQAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
