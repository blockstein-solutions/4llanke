import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  className,
  id,
}: Props) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4 flex items-center gap-2", light ? "text-cyan-300" : "text-brand-600", align === "center" && "justify-center")}>
          <span aria-hidden className={cn("h-px w-6", light ? "bg-cyan-400/60" : "bg-brand-500/50")} />
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "text-[1.9rem] font-semibold leading-[1.12] sm:text-4xl lg:text-[2.6rem]",
          light ? "text-white" : "text-heading",
        )}
      >
        {title}
      </Tag>
      {description && (
        <div className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-slate-300" : "text-body")}>
          {description}
        </div>
      )}
    </div>
  );
}
