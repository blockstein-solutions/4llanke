import type { ReactNode } from "react";

export interface Guide {
  slug: string;
  /** Short label shown above the title. */
  topic: string;
  /** Main heading (H1). */
  title: string;
  /** Search title, without the "| 4LLANKE" suffix. */
  metaTitle: string;
  metaDescription: string;
  summary: string;
  /** ISO dates. Change `updated` only when the content has really been rechecked. */
  published: string;
  updated: string;
  /** Service slugs from src/config/business.ts. Prices are read from there. */
  services: string[];
  /** Slugs of three guides to read next. */
  related: string[];
  quickAnswer: ReactNode;
  sections: Array<{ id: string; title: string; body: ReactNode }>;
  sources: Array<{ label: string; href: string }>;
}
