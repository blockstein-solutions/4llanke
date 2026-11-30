import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { HowItWorksCompact } from "./HowItWorksSteps";

export function HowItWorksPreview() {
  return (
    <section aria-labelledby="hiw-title" className="bg-mist-50 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="hiw-title"
          eyebrow="How it works"
          align="center"
          title="Four simple steps to get support"
          description="No complicated sign-ups. Choose a service, talk to us, and we take it from there."
        />
        <div className="mt-14">
          <HowItWorksCompact />
        </div>
        <div className="mt-12 flex justify-center">
          <ButtonLink href="/how-it-works" variant="secondary">
            See the full process <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
