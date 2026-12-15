import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function FinalCTA({
  title = "Ready to Get Started?",
  body = "Whether you are exploring AI freelancing, need help navigating a platform, preparing for opportunities, or sponsoring someone else’s learning journey, we are here to help.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-mist-50 py-16 sm:py-24">
      <div className="container-page">
        <div className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -bottom-56 left-1/2 -z-10 h-[28rem] w-[56rem] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-500)_42%,transparent),transparent)]" />
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-semibold text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{body}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/services" variant="light" size="lg">
              Explore Services <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outlineLight" size="lg">
              Contact 4LLANKE
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
