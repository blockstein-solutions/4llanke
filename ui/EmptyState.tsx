import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Neutral placeholder for content that hasn't been configured yet. */
export function EmptyState({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl border border-dashed border-mist-300 bg-white/60 p-4 text-sm", className)}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mist-100 text-ink-600">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div>
        <p className="font-semibold text-heading">{title}</p>
        {children && <div className="mt-0.5 leading-relaxed text-body">{children}</div>}
      </div>
    </div>
  );
}
