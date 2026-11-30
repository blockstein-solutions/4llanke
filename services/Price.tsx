import type { Service } from "@/config/business";
import { cn } from "@/lib/utils";

/** Price with small currency code — e.g. KES 2,000. */
export function Price({ price, className, size = "md" }: { price: Service["price"]; className?: string; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5 font-display text-heading", className)}>
      <span className={cn("font-mono font-medium tracking-wider text-body", size === "sm" ? "text-[0.65rem]" : "text-xs")}>
        {price.currency}
      </span>
      <span
        className={cn(
          "font-semibold tabular-nums tracking-tight",
          size === "sm" && "text-lg",
          size === "md" && "text-2xl",
          size === "lg" && "text-[2rem]",
        )}
      >
        {price.amount.toLocaleString("en-US")}
      </span>
    </span>
  );
}
