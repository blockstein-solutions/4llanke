import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "@/config/business";
import { cn, formatPrice } from "@/lib/utils";

/** Link to a service with its current catalog price, e.g. "Platform Onboarding (KES 2,000)". */
export function ServiceLink({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service "${slug}"`);
  return (
    <>
      <Link href={`/services/${s.slug}`}>{s.title}</Link> ({formatPrice(s.price)})
    </>
  );
}

export function GuideLink({ slug, children }: { slug: string; children: ReactNode }) {
  return <Link href={`/guides/${slug}`}>{children}</Link>;
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Wide tables scroll sideways on phones. Use `compact` when the cells are short enough to fit. */
export function Table({ caption, head, rows, compact }: { caption: string; head: string[]; rows: ReactNode[][]; compact?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-mist-200" tabIndex={0} role="region" aria-label={caption}>
      <table className={cn("w-full text-left text-sm", compact ? "[&_td]:px-2 [&_th]:px-2 sm:[&_td]:px-4 sm:[&_th]:px-4" : "min-w-[36rem]")}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-mist-50 text-heading">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-mist-200">
          {rows.map((r, i) => (
            <tr key={i} className="align-top">
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 font-semibold text-heading">
                    {c}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
