import { ArrowRight, BrainCircuit, FileUser, ListTodo, MessagesSquare, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { services } from "@/config/business";
import { PricingCard } from "@/components/services/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

const icons: Record<string, LucideIcon> = {
  "ai-training": BrainCircuit,
  "ai-tasking-guidance": ListTodo,
  "platform-onboarding": Rocket,
  "cv-preparation": FileUser,
  "one-on-one-consultation": MessagesSquare,
};

export function FeaturedServices() {
  const featured = services.filter((s) => s.showOnHome).slice(0, 3);
  return (
    <section aria-labelledby="featured-title" className="relative bg-mist-50 py-20 sm:py-28">
      <div aria-hidden className="bg-dots-light mask-fade-b absolute inset-x-0 top-0 h-72" />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="featured-title"
            eyebrow="Featured services"
            title="Practical support for every stage"
            description="From your first lesson on AI training to understanding live task workflows — choose the support that fits where you are."
          />
          <ButtonLink href="/services" variant="secondary" className="self-start md:self-auto">
            All {services.length} services <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((s, i) => (
            <PricingCard key={s.slug} service={s} icon={icons[s.slug] ?? BrainCircuit} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
