import type { Guide } from "./types";
import { jobsByCountry } from "./jobs-by-country";
import { outlierKenya } from "./outlier-kenya";
import { handshakeRequirements } from "./handshake-requirements";
import { outlierVsHandshake } from "./outlier-vs-handshake";
import { platformsKenya } from "./platforms-kenya";
import { passAssessments } from "./pass-assessments";
import { cvChecklist } from "./cv-checklist";
import { mpesaRemoteWork } from "./mpesa-remote-work";
import { vibecoding } from "./vibecoding";

export const guides: Guide[] = [
  jobsByCountry,
  platformsKenya,
  outlierKenya,
  handshakeRequirements,
  outlierVsHandshake,
  passAssessments,
  cvChecklist,
  mpesaRemoteWork,
  vibecoding,
];

export function getGuides(slugs: string[]): Guide[] {
  return slugs.map((slug) => {
    const g = guides.find((x) => x.slug === slug);
    if (!g) throw new Error(`Unknown guide "${slug}"`);
    return g;
  });
}
