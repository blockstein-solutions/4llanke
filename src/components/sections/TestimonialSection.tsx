import { businessConfig } from "@/config/business";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "./TestimonialCard";

/** Renders nothing until genuine testimonials are added in business.ts. */
export function TestimonialSection() {
  const items = businessConfig.testimonials;
  if (!items.length) return null;
  return (
    <section aria-labelledby="testimonials-title" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="testimonials-title" eyebrow="Client feedback" title="What our clients say" align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <TestimonialCard key={`${t.name}-${t.quote.slice(0, 20)}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
