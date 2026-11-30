import { ArrowRight, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/PageHeader";
import { HowItWorksDetailed } from "@/components/sections/HowItWorksSteps";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { PaymentMethods } from "@/components/contact/PaymentMethods";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "How to get AI training, onboarding guidance or tasking support from 4LLANKE in four simple steps — explore, select, contact us, then pay and receive your service.",
  path: "/how-it-works",
});

const promises = [
  "We explain requirements and limits before you pay.",
  "We never ask for platform passwords, login codes or PINs.",
  "We don’t promise approvals, tasks or earnings — platforms decide those.",
  "Accounts are always created and run in your own legitimate identity.",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="From first question to the support you need — in four steps"
        description="A simple, transparent process whether you’re getting support for yourself or sponsoring someone else."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/services" size="lg">
            Start with Step 1 <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </PageHeader>

      <section aria-label="The four steps" className="bg-mist-50 py-16 sm:py-24">
        <div className="container-page">
          <HowItWorksDetailed />
        </div>
      </section>

      <section aria-labelledby="commit-title" className="bg-white py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-2 text-brand-600">
              <span aria-hidden className="h-px w-6 bg-brand-500/50" />
              Our commitments
            </p>
            <h2 id="commit-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
              What you can expect from us at every step
            </h2>
            <ul className="mt-8 space-y-4">
              {promises.map((p) => (
                <li key={p} className="flex gap-3 text-lg">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                  <span className="text-heading/85">{p}</span>
                </li>
              ))}
            </ul>
            <WhatsAppButton label="Talk to Us on WhatsApp" fallbackLabel="Contact Us" className="mt-10" />
          </div>
          <div className="rounded-3xl bg-mist-50 p-6 ring-1 ring-mist-200 sm:p-8">
            <h2 className="text-xl font-semibold">Payment methods</h2>
            <p className="mt-2 mb-6 text-sm">Step 4 uses any of these.</p>
            <PaymentMethods />
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
