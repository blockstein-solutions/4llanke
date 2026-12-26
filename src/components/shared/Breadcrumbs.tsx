import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** Visible breadcrumb trail for dark page headers, plus matching structured data. */
export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-400">
          {items.map((it, i) => (
            <li key={it.path} className="flex gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-slate-300">
                  {it.name}
                </span>
              ) : (
                <Link href={it.path} className="underline-offset-4 hover:text-white hover:underline">
                  {it.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
