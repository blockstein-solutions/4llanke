"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { FAQ } from "@/config/business";
import { cn } from "@/lib/utils";

/**
 * Accessible accordion (WAI-ARIA pattern): buttons with aria-expanded /
 * aria-controls, regions labelled by their button, arrow/Home/End keys.
 * Multiple items may be open at once.
 */
export function FAQAccordion({ items, defaultOpen = 0 }: { items: FAQ[]; defaultOpen?: number | null }) {
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen === null ? [] : [defaultOpen]));
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = items.length - 1;
    let target: number | null = null;
    if (e.key === "ArrowDown") target = i === last ? 0 : i + 1;
    if (e.key === "ArrowUp") target = i === 0 ? last : i - 1;
    if (e.key === "Home") target = 0;
    if (e.key === "End") target = last;
    if (target !== null) {
      e.preventDefault();
      refs.current[target]?.focus();
    }
  };

  return (
    <div className="divide-y divide-mist-200 rounded-3xl bg-white px-5 shadow-card ring-1 ring-mist-200 sm:px-7">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={item.question}>
            <h3 className="font-sans">
              <button
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex w-full items-center justify-between gap-5 py-5 text-left"
              >
                <span className={cn("text-[1.02rem] font-semibold transition-colors", isOpen ? "text-brand-600" : "text-heading group-hover:text-brand-600")}>
                  {item.question}
                </span>
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 transition-all duration-300",
                    isOpen ? "rotate-45 bg-brand-500 text-white ring-brand-500" : "text-body ring-mist-300 group-hover:ring-brand-400",
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="accordion-panel" data-open={isOpen} inert={!isOpen}>
              <div>
                <div className="pr-10 pb-6 leading-relaxed">
                  <p>{item.answer}</p>
                  {item.link && (
                    <Link href={item.link.href} className="mt-2 inline-block font-semibold text-brand-600 underline underline-offset-4">
                      {item.link.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
