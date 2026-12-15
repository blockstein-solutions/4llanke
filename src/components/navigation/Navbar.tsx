"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav-links";
import { MobileNav } from "./MobileNav";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 rounded-2xl px-3 pl-4 transition-all duration-300 sm:px-4 sm:pl-5",
          scrolled
            ? "bg-ink-950 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.6)] ring-1 ring-white/10 lg:bg-ink-950/85 lg:backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <Logo tone="light" compact />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors",
                      active ? "text-white" : "text-slate-300 hover:text-white",
                    )}
                  >
                    {l.label}
                    {active && (
                      <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-brand-400 to-cyan-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Wrapper controls visibility: cn() doesn't merge Tailwind classes, so
              "hidden" on the button itself would lose to its base inline-flex. */}
          <span className="hidden sm:inline-flex">
            <ButtonLink href="/services" size="sm">
              Explore Services
            </ButtonLink>
          </span>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
