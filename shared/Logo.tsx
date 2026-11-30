import Link from "next/link";
import { cn } from "@/lib/utils";
import { businessConfig } from "@/config/business";

/** The 4LLANKE symbol: a geometric "4" drawn as a path ending in a node. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#165DFF" />
          <stop offset="1" stopColor="#1FA8F5" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#lm-g)" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".18" />
      <path
        d="M19 7.5 9 20h11.5M19 7.5V25"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.6" cy="20" r="2.4" fill="#BFF0FF" />
    </svg>
  );
}

interface LogoProps {
  tone?: "light" | "dark";
  /** Hide the wordmark below the sm breakpoint. */
  compact?: boolean;
  className?: string;
  href?: string | null;
}

/** Reusable 4LLANKE logo. `tone="light"` = white text for dark backgrounds. */
export function Logo({ tone = "dark", compact = false, className, href = "/" }: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-[1.2rem] font-bold leading-none tracking-[0.06em]",
          tone === "light" ? "text-white" : "text-heading",
          compact && "max-[299px]:sr-only",
        )}
      >
        4LL<span className={tone === "light" ? "text-cyan-400" : "text-brand-500"}>A</span>NKE
      </span>
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} aria-label={`${businessConfig.name} — home`} className="inline-flex rounded-lg">
      {content}
    </Link>
  );
}
