import { Bitcoin, Landmark, ShieldCheck, Smartphone, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { businessConfig, type PaymentMethod } from "@/config/business";
import { cn, hasValue } from "@/lib/utils";

const icons: Record<PaymentMethod["id"], LucideIcon> = {
  mpesa: Smartphone,
  mpesaTill: Store,
  bankTransfer: Landmark,
  cryptocurrency: Bitcoin,
};

/** Accepted payment methods. Shows public details only if configured. */
export function PaymentMethods({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const methods = businessConfig.paymentMethods.filter((m) => m.enabled);
  const dark = tone === "dark";
  return (
    <div>
      <ul className={cn("grid gap-3", compact ? "grid-cols-2" : "sm:grid-cols-2")}>
        {methods.map((m) => {
          const Icon = icons[m.id];
          return (
            <li
              key={m.id}
              className={cn(
                "rounded-2xl p-4 ring-1",
                dark ? "bg-white/[0.04] ring-white/10" : "bg-white ring-mist-200",
                !compact && "sm:p-5",
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", dark ? "bg-white/10 text-cyan-300" : "bg-brand-50 text-brand-600")}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <p className={cn("text-sm font-semibold", dark ? "text-white" : "text-heading")}>{m.label}</p>
              </div>
              {!compact && <p className={cn("mt-3 text-sm leading-relaxed", dark ? "text-slate-400" : "text-body")}>{m.description}</p>}
              {!compact && hasValue(m.details) && (
                <p className={cn("mt-2 font-mono text-sm", dark ? "text-cyan-300" : "text-heading")}>{m.details}</p>
              )}
            </li>
          );
        })}
      </ul>
      <p className={cn("mt-4 flex gap-2.5 text-sm leading-relaxed", dark ? "text-slate-300" : "text-heading/80")}>
        <ShieldCheck className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-cyan-400" : "text-brand-500")} aria-hidden />
        <span>
          {businessConfig.paymentNote} We never ask for card numbers, PINs or passwords.
        </span>
      </p>
    </div>
  );
}
