import { Info } from "lucide-react";
import { businessConfig } from "@/config/business";

export function SupportedPlatforms() {
  return (
    <section aria-labelledby="platforms-title" className="on-dark relative overflow-hidden bg-ink-900 py-20 sm:py-24">
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="container-page relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-2 text-cyan-300">
            <span aria-hidden className="h-px w-6 bg-cyan-400/60" />
            Platforms we guide on
          </p>
          <h2 id="platforms-title" className="mt-4 text-3xl leading-tight font-semibold text-white sm:text-4xl">
            Know the platforms before you start
          </h2>
          <p className="mt-5 leading-relaxed text-slate-300">
            We provide independent education on how leading AI training platforms work — their onboarding, dashboards and task
            expectations — so you can approach them with confidence.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-4 sm:grid-cols-2">
            {businessConfig.platforms.map((p) => (
              <li key={p.name} className="group rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.05] hover:ring-cyan-400/30">
                <div className="flex items-center justify-between">
                  <p className="font-display text-2xl font-semibold tracking-tight text-white">{p.name}</p>
                  <span className="rounded-full px-2 py-0.5 font-mono text-[0.6rem] tracking-wider text-slate-400 uppercase ring-1 ring-white/15">
                    Independent guidance
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{p.note}</p>
              </li>
            ))}
            <li className="rounded-2xl border border-dashed border-white/15 p-6 sm:col-span-2">
              <p className="text-sm text-slate-400">
                Using another AI training platform? Ask us — we’ll tell you honestly whether we can help.
              </p>
            </li>
          </ul>
          <p className="mt-5 flex gap-2.5 text-[0.82rem] leading-relaxed text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden />
            4LLANKE is not affiliated with or endorsed by these platforms. Platform availability, eligibility, acceptance and
            opportunities are controlled entirely by the respective platforms.
          </p>
        </div>
      </div>
    </section>
  );
}
