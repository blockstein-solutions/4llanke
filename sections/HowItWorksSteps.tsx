import { CreditCard, MessageSquareText, MousePointerClick, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  short: string;
  body: string;
  points: string[];
  icon: LucideIcon;
}

export const steps: Step[] = [
  {
    title: "Explore our services",
    short: "Browse what we offer and see every price upfront.",
    body: "Browse the services and identify the support you need.",
    points: ["All eight services and prices are listed openly", "Not sure? A consultation helps you decide"],
    icon: Search,
  },
  {
    title: "Select your service",
    short: "Pick the support that fits where you are.",
    body: "Choose AI training, tasking guidance, onboarding assistance, CV preparation, a consultation, or another available service.",
    points: ["Choose for yourself or for someone you sponsor", "Each service lists what’s included and its limits"],
    icon: MousePointerClick,
  },
  {
    title: "Contact us",
    short: "Message us and we explain the requirements.",
    body: "Contact 4LLANKE through WhatsApp or our contact form. We will explain the process, requirements, and next steps.",
    points: ["One click opens a pre-written WhatsApp message", "We never ask for passwords or login codes"],
    icon: MessageSquareText,
  },
  {
    title: "Complete payment and receive your service",
    short: "Pay once confirmed, then we arrange your support.",
    body: "Once the service is confirmed, we provide payment instructions and arrange the support you requested.",
    points: ["M-Pesa, Till, bank transfer or cryptocurrency", "Payment only after the service is confirmed"],
    icon: CreditCard,
  },
];

/** Compact 4-step strip (homepage preview). */
export function HowItWorksCompact({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-4 md:grid-cols-4 md:gap-0">
      <span aria-hidden className={cn("absolute top-6 right-[12.5%] left-[12.5%] hidden h-px md:block", dark ? "bg-white/10" : "bg-mist-300")} />
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:px-4 md:text-center">
            <span
              className={cn(
                "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl ring-1",
                dark ? "bg-ink-900 text-cyan-300 ring-white/10" : "bg-white text-brand-600 shadow-card ring-mist-200",
              )}
            >
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <div className="md:mt-5">
              <p className={cn("font-mono text-xs", dark ? "text-cyan-400/80" : "text-brand-600")}>Step {i + 1}</p>
              <h3 className={cn("mt-1 font-semibold", dark ? "text-white" : "text-heading")}>{s.title}</h3>
              <p className={cn("mt-1.5 text-sm leading-relaxed", dark ? "text-slate-400" : "text-body")}>{s.short}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Detailed vertical timeline (How It Works page). */
export function HowItWorksDetailed() {
  return (
    <ol className="relative space-y-6 sm:space-y-8">
      {steps.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="relative grid gap-6 rounded-3xl bg-white p-6 shadow-card ring-1 ring-mist-200 sm:grid-cols-[auto_1fr] sm:p-8 lg:grid-cols-[auto_1fr_18rem] lg:gap-10">
            <div className="flex items-center gap-4 sm:flex-col sm:items-start">
              <span className="font-display text-5xl font-semibold tracking-tighter text-transparent [-webkit-text-stroke:1.5px_var(--color-brand-500)] sm:text-6xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink-950 text-cyan-300">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
            </div>
            <div>
              <p className="eyebrow text-[0.68rem] text-brand-600">Step {i + 1}</p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-[1.7rem]">{s.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{s.body}</p>
            </div>
            <ul className="space-y-2.5 self-center rounded-2xl bg-mist-50 p-5 text-sm ring-1 ring-mist-200 sm:col-span-2 lg:col-span-1">
              {s.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span className="text-heading/80">{p}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
