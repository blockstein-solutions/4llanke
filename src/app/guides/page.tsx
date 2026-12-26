import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";
import { GuideCard } from "@/components/guides/GuideCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata = pageMetadata({
  title: "AI Training & Remote Work Guides",
  description:
    "Plain guides to AI training work from Kenya and abroad: Outlier and Handshake AI rules, platforms open to Kenya, assessments, CVs, M-Pesa and vibecoding.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="AI training and remote work, explained plainly"
        description="What each platform requires, who it accepts and how the money reaches you. Platform rules are checked against official pages and dated."
      >
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]}
        />
      </PageHeader>
      <section aria-label="All guides" className="bg-mist-50 py-16 sm:py-24">
        <ul className="container-page grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <GuideCard guide={g} />
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA title="Want help with your own situation?" body="Browse our services and prices, or send us a question. We will tell you what fits and what does not." />
    </>
  );
}
