import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Guide } from "@/content/guides/types";

export function GuideCard({ guide, as: Tag = "h2" }: { guide: Guide; as?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-mist-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <p className="eyebrow text-[0.68rem] text-brand-600">{guide.topic}</p>
      <Tag className="mt-3 text-lg font-semibold">
        <Link href={`/guides/${guide.slug}`} className="after:absolute after:inset-0 after:rounded-3xl group-hover:text-brand-600">
          {guide.title}
        </Link>
      </Tag>
      <p className="mt-2 text-[0.92rem] leading-relaxed">{guide.summary}</p>
      <ArrowUpRight className="mt-auto h-5 w-5 pt-1 text-body group-hover:text-brand-500" aria-hidden />
    </article>
  );
}
