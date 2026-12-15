import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink-950 pt-28 pb-16 sm:pt-36 lg:pt-40 lg:pb-28">
      <div aria-hidden className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-80" />
      <div aria-hidden className="absolute top-[-20%] left-[-10%] -z-10 -mt-20 -ml-20 h-[44rem] w-[44rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-600)_28%,transparent),transparent)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="motion-safe:animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] py-1.5 pr-4 pl-1.5 text-xs font-medium text-slate-300 ring-1 ring-white/10">
            <span className="rounded-full bg-brand-500 px-2 py-0.5 font-mono text-[0.62rem] tracking-wider text-white uppercase">Kenya</span>
            AI training · Onboarding · Tasking support
          </p>
          <h1 id="hero-title" className="mt-7 text-[2.5rem] leading-[1.04] font-semibold text-white sm:text-6xl lg:text-[4.1rem]">
            Your Gateway to <span className="text-gradient">AI Training &amp; Freelancing</span> Opportunities.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Get practical AI training, platform onboarding assistance, tasking guidance, CV preparation, and personalized support to
            navigate the world of AI freelancing.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/services" size="lg">
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <WhatsAppButton label="Talk to Us on WhatsApp" fallbackLabel="Send Us a Message" variant="outlineLight" size="lg" showIcon />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            {["Prices listed upfront", "Personal, human guidance", "Sponsors abroad welcome"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-cyan-400" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
