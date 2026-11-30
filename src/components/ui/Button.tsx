import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "outlineLight" | "whatsapp";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 select-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-500 text-white shadow-[0_8px_24px_-10px_rgb(22_93_255/0.7)] hover:bg-brand-600 hover:shadow-[0_12px_28px_-10px_rgb(22_93_255/0.8)] active:translate-y-px",
  secondary: "bg-white text-heading ring-1 ring-mist-300 hover:ring-brand-400 hover:text-brand-600 shadow-card",
  ghost: "text-heading hover:bg-mist-100",
  light: "bg-white text-ink-950 hover:bg-brand-50 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]",
  outlineLight: "text-white ring-1 ring-white/25 hover:ring-white/60 hover:bg-white/5",
  whatsapp: "bg-[#1f9d55] text-white hover:bg-[#188a49] shadow-[0_8px_24px_-12px_rgb(31_157_85/0.8)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & { href: string; external?: boolean } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;

/** Link styled as a button. External links open in a new tab safely. */
export function ButtonLink({ href, external, variant, size, className, children, ...rest }: LinkButtonProps) {
  const cls = buttonClasses(variant, size, className);
  const isExternal = external ?? /^https?:\/\//.test(href);
  if (isExternal || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

type NativeButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({ variant, size, className, children, type = "button", ...rest }: NativeButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
