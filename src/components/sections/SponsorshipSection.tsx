import { Check } from "lucide-react";
import { SponsorForm } from "./SponsorForm";

export function SponsorshipSection() {
  return (
    <section id="sponsor" aria-labelledby="sponsor-title" className="on-dark relative isolate overflow-hidden bg-ink-950 py-20 sm:py-28">
      <div aria-hidden className="bg-grid-dark mask-radial absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute top-1/3 right-[-10%] -z-10 -mt-20 -mr-20 h-[40rem] w-[40rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-cyan-400)_14%,transparent),transparent)]" />
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow flex items-center gap-2 text-cyan-300">
            <span aria-hidden className="h-px w-6 bg-cyan-400/60" />
            For the diaspora
          </p>
          <h2 id="sponsor-title" className="mt-4 text-[2.1rem] leading-[1.08] font-semibold text-white sm:text-5xl">
            Invest in Someone’s Digital Future.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-300">
            <p>Living abroad and looking for a practical way to support someone back home?</p>
            <p>
              You can sponsor AI training, onboarding guidance, CV preparation, or consultations for a family member or someone you
              care about.
            </p>
            <p>We help make the process straightforward—from selecting the service to arranging support for the recipient.</p>
          </div>
          <ul className="mt-8 grid gap-3 text-[0.95rem] text-slate-300 sm:grid-cols-2">
            {["You choose and pay for the service", "We arrange support with the recipient", "Bank transfer & crypto for sponsors abroad", "Clear prices in KES and USD"].map(
              (t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden /> {t}
                </li>
              ),
            )}
          </ul>
          <p className="mt-8 border-l-2 border-white/15 pl-4 text-sm leading-relaxed text-slate-400">
            Sponsoring a service pays for education and guidance. It does not guarantee employment, platform acceptance, task
            availability or income.
          </p>
        </div>
        <SponsorForm />
      </div>
    </section>
  );
}
