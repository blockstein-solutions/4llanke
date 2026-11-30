import { BookOpenCheck, Check, FileText, GraduationCap, ListChecks, UserRound } from "lucide-react";

/**
 * Decorative hero composition: an illustrative AI task workspace with
 * floating onboarding, learning and human-support cards.
 * Purely visual — contains no statistics or claims. Hidden from screen readers.
 */
export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[5/4.4] w-full max-w-[34rem] select-none sm:aspect-[5/4]">
      {/* connected nodes */}
      <svg viewBox="0 0 500 440" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#28C5FF" stopOpacity=".55" />
            <stop offset="1" stopColor="#165DFF" stopOpacity=".1" />
          </linearGradient>
          <radialGradient id="hv-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#165DFF" stopOpacity=".45" />
            <stop offset="1" stopColor="#165DFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="270" cy="220" r="210" fill="url(#hv-glow)" />
        <path d="M40 360 C 120 300, 150 250, 250 230 S 420 150, 470 60" stroke="url(#hv-line)" strokeWidth="1.2" strokeDasharray="3 6" />
        <path d="M20 120 C 110 140, 170 200, 250 230" stroke="url(#hv-line)" strokeWidth="1.2" />
        <path d="M250 230 C 320 260, 380 330, 480 380" stroke="url(#hv-line)" strokeWidth="1.2" />
        {[
          [40, 360],
          [20, 120],
          [470, 60],
          [480, 380],
          [250, 230],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="#28C5FF" fillOpacity=".12" />
            <circle cx={x} cy={y} r="2.6" fill="#7DDCFF" />
          </g>
        ))}
      </svg>

      {/* main workspace */}
      <div className="absolute top-[13%] left-[7%] w-[78%] rounded-2xl bg-ink-900/90 p-1 shadow-glow ring-1 ring-white/10 backdrop-blur-md motion-safe:animate-rise sm:left-[9%]">
        <div className="flex items-center justify-between rounded-t-xl px-3.5 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[0.6rem] tracking-widest text-slate-400 uppercase">Task workspace</span>
          <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-[0.6rem] font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
            Guided
          </span>
        </div>
        <div className="rounded-xl bg-ink-950/80 p-4 ring-1 ring-white/[0.06] sm:p-5">
          <div className="flex items-center gap-2 text-[0.65rem] text-slate-400">
            <ListChecks className="h-3.5 w-3.5 text-brand-400" />
            <span className="font-mono tracking-wider uppercase">Response evaluation</span>
          </div>
          <p className="mt-2 font-display text-sm font-semibold text-white sm:text-base">Compare two AI responses</p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Response A", "Response B"].map((r, i) => (
              <div key={r} className={`rounded-lg p-2.5 ring-1 ${i === 0 ? "bg-brand-500/10 ring-brand-500/40" : "bg-white/[0.03] ring-white/[0.07]"}`}>
                <p className="text-[0.6rem] font-semibold text-slate-300">{r}</p>
                <div className="mt-2 space-y-1.5">
                  <span className="block h-1 w-full rounded bg-white/15" />
                  <span className="block h-1 w-4/5 rounded bg-white/10" />
                  <span className="block h-1 w-3/5 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {[
              { label: "Accuracy", done: true },
              { label: "Follows instructions", done: true },
              { label: "Clarity & tone", done: false },
            ].map((c) => (
              <div key={c.label} className="flex items-center justify-between text-[0.7rem]">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className={`grid h-4 w-4 place-items-center rounded ${c.done ? "bg-brand-500 text-white" : "ring-1 ring-white/25"}`}>
                    {c.done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                  {c.label}
                </span>
                <span className={`font-mono text-[0.6rem] ${c.done ? "text-cyan-300" : "text-slate-500"}`}>{c.done ? "checked" : "review"}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400" />
          </div>
        </div>
      </div>

      {/* onboarding path */}
      <div className="absolute top-[2%] right-0 w-[44%] rounded-2xl bg-white p-3.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] motion-safe:animate-float sm:right-[-2%] sm:w-[40%]">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-50 text-brand-600">
            <GraduationCap className="h-3.5 w-3.5" />
          </span>
          <p className="text-[0.7rem] font-semibold text-heading">Onboarding path</p>
        </div>
        <ol className="mt-3 space-y-2">
          {[
            { t: "Profile setup", s: "done" },
            { t: "Assessment prep", s: "now" },
            { t: "Task workflows", s: "next" },
          ].map((s) => (
            <li key={s.t} className="flex items-center gap-2 text-[0.65rem]">
              <span
                className={
                  s.s === "done"
                    ? "grid h-3.5 w-3.5 place-items-center rounded-full bg-brand-500 text-white"
                    : s.s === "now"
                      ? "h-3.5 w-3.5 rounded-full border-2 border-brand-500 bg-brand-50"
                      : "h-3.5 w-3.5 rounded-full border border-mist-300"
                }
              >
                {s.s === "done" && <Check className="h-2 w-2" strokeWidth={4} />}
              </span>
              <span className={s.s === "next" ? "text-body/70" : "font-medium text-heading"}>{s.t}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* human support */}
      <div className="absolute bottom-[3%] left-0 w-[58%] rounded-2xl bg-white/95 p-3.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur motion-safe:animate-float [animation-delay:-3s] sm:bottom-[6%] sm:left-[-3%] sm:w-[52%]">
        <div className="flex items-start gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-950 text-cyan-300">
            <UserRound className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.65rem] font-semibold text-heading">
              Your 4LLANKE guide <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle" />
            </p>
            <p className="mt-1 rounded-xl rounded-tl-sm bg-mist-100 px-2.5 py-1.5 text-[0.68rem] leading-snug text-heading/80">
              Let’s walk through the task guidelines together.
            </p>
          </div>
        </div>
      </div>

      {/* learning + CV chips */}
      <div className="absolute right-[2%] bottom-[0%] flex flex-col items-end gap-2 sm:bottom-[1%]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-800/90 px-3 py-1.5 text-[0.65rem] font-medium text-slate-200 ring-1 ring-white/10 backdrop-blur">
          <BookOpenCheck className="h-3.5 w-3.5 text-cyan-300" /> Module: Quality guidelines
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-800/90 px-3 py-1.5 text-[0.65rem] font-medium text-slate-200 ring-1 ring-white/10 backdrop-blur">
          <FileText className="h-3.5 w-3.5 text-cyan-300" /> CV tailored for remote roles
        </span>
      </div>
    </div>
  );
}
