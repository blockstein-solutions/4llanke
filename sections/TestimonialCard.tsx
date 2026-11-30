import { Quote } from "lucide-react";
import type { Testimonial } from "@/config/business";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-card ring-1 ring-mist-200">
      <Quote className="h-6 w-6 text-brand-500" aria-hidden />
      <blockquote className="mt-4 flex-1 leading-relaxed text-heading/90">“{t.quote}”</blockquote>
      <figcaption className="mt-6 border-t border-mist-200 pt-4 text-sm">
        <span className="font-semibold text-heading">{t.name}</span>
        <span className="block text-body">
          {t.role}
          {t.service ? ` · ${t.service}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}
