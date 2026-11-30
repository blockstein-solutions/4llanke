import { Info } from "lucide-react";
import { businessConfig } from "@/config/business";
import { cn } from "@/lib/utils";

/** The mandatory independence / eligibility disclaimer. */
export function Disclaimer({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <aside
      aria-label="Independence and eligibility disclaimer"
      className={cn(
        "flex gap-3 rounded-2xl p-4 text-[0.85rem] leading-relaxed sm:p-5",
        dark ? "bg-white/[0.04] text-slate-400 ring-1 ring-white/10" : "bg-white text-body ring-1 ring-mist-200",
        className,
      )}
    >
      <Info className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-cyan-400" : "text-brand-500")} aria-hidden />
      <p>{businessConfig.disclaimer}</p>
    </aside>
  );
}
