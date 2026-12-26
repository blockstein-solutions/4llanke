"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { createGeneralInquiry } from "@/lib/whatsapp";
import { businessConfig } from "@/config/business";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav-links";

export function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const waLink = createGeneralInquiry();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal needs client mount
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const f = items[0];
        const l = items[items.length - 1];
        if (e.shiftKey && document.activeElement === f) {
          e.preventDefault();
          l.focus();
        } else if (!e.shiftKey && document.activeElement === l) {
          e.preventDefault();
          f.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const panel = (
    <div
      className={cn("on-dark fixed inset-0 z-[60] lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <div
        onClick={close}
        className={cn("absolute inset-0 bg-ink-950/80 transition-opacity duration-300", open ? "opacity-100 backdrop-blur-sm" : "opacity-0")}
      />
      <div
        ref={panelRef}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={cn(
          "absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-3xl bg-ink-900 ring-1 ring-white/10 shadow-2xl transition-all duration-300 ease-out",
          open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 pl-5">
          <Logo tone="light" href={null} />
          <button
            type="button"
            onClick={close}
            className="grid h-10 w-10 place-items-center rounded-full text-slate-300 ring-1 ring-white/15 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="px-3 pb-3">
          <ul className="divide-y divide-white/[0.06]">
            {navLinks.map((l, i) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-4 font-display text-lg font-medium",
                      active ? "text-white" : "text-slate-300",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-cyan-400/70">0{i + 1}</span>
                      {l.label}
                    </span>
                    <ArrowUpRight className={cn("h-4 w-4", active ? "text-cyan-400" : "text-slate-500")} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 grid gap-2 border-t border-white/[0.06] pt-4">
            <ButtonLink href="/services" onClick={() => setOpen(false)} className="w-full">
              Explore Services
            </ButtonLink>
            {waLink ? (
              <ButtonLink href={waLink} variant="outlineLight" className="w-full">
                <WhatsAppIcon /> Talk to Us on WhatsApp
              </ButtonLink>
            ) : (
              <ButtonLink href="/contact#inquiry" onClick={() => setOpen(false)} variant="outlineLight" className="w-full">
                Contact {businessConfig.name}
              </ButtonLink>
            )}
          </div>
        </nav>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="grid h-10 w-10 place-items-center rounded-full text-white ring-1 ring-white/15 transition hover:ring-white/40 lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden />
        <span className="sr-only">Open menu</span>
      </button>
      {mounted && createPortal(panel, document.body)}
    </>
  );
}
