import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { SupportedPlatforms } from "@/components/sections/SupportedPlatforms";
import { TrustSection } from "@/components/sections/TrustSection";
import { HowItWorksPreview } from "@/components/sections/HowItWorksPreview";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { SponsorshipSection } from "@/components/sections/SponsorshipSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JsonLd } from "@/components/shared/JsonLd";
import { faqs } from "@/config/business";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedServices />
      <SupportedPlatforms />
      <TrustSection />
      <HowItWorksPreview />
      <PricingPreview />
      <SponsorshipSection />
      <TestimonialSection />
      <FAQSection />
      <FinalCTA />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}
