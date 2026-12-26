import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/config/business";
import { getGuides, guides } from "@/content/guides";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { GuideCard } from "@/components/guides/GuideCard";
import { Price } from "@/components/services/Price";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHeader } from "@/components/shared/PageHeader";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  const meta = pageMetadata({ title: g.metaTitle, description: g.metaDescription, path: `/guides/${g.slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: g.published, modifiedTime: g.updated } };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const prose =
  "leading-relaxed [&_a]:font-medium [&_a]:text-brand-600 [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_strong]:text-heading [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5";

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();
  const linked = guide.services.map((s) => services.find((x) => x.slug === s)!);

  return (
    <>
      <PageHeader eyebrow={guide.topic} title={guide.title} description={guide.summary}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]}
        />
        <p className="mt-4 text-sm text-slate-400">
          By{" "}
          <Link href="/about" className="text-slate-300 underline underline-offset-4 hover:text-white">
            Allano
          </Link>
          , founder of 4LLANKE. Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>.
        </p>
      </PageHeader>

      <div className="bg-white py-14 sm:py-20">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article id="guide-body" className={`min-w-0 max-w-3xl lg:col-span-8 ${prose}`}>
            <div className="space-y-4 rounded-3xl bg-brand-50 p-6 text-heading/90 ring-1 ring-brand-100">
              <h2 className="text-lg font-semibold">Quick answer</h2>
              {guide.quickAnswer}
            </div>
            {guide.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-12 space-y-4">
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                {s.body}
              </section>
            ))}
            {guide.sources.length > 0 && (
              <section id="sources" className="mt-12 border-t border-mist-200 pt-8 text-sm">
                <h2 className="text-lg font-semibold">Sources</h2>
                <p className="mt-3">Checked on {formatDate(guide.updated)}. Rules change, so open the official page before you apply.</p>
                <ul className="mt-3">
                  {guide.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          <aside aria-label="Related services" className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <h2 className="text-lg font-semibold">Get help from 4LLANKE</h2>
              {linked.map((s) => (
                <div key={s.slug} className="rounded-3xl bg-mist-50 p-5 ring-1 ring-mist-200">
                  <h3 className="font-semibold">
                    <Link href={`/services/${s.slug}`} className="hover:text-brand-600">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">{s.summary}</p>
                  <Price price={s.price} size="sm" className="mt-3" />
                  <WhatsAppButton service={s} label={s.cta} variant="primary" className="mt-4 w-full whitespace-normal text-center" />
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="more-title" className="bg-mist-50 py-16 sm:py-20">
        <div className="container-page">
          <h2 id="more-title" className="text-2xl font-semibold">
            Read next
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {getGuides(guide.related).map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} as="h3" />
              </li>
            ))}
          </ul>
          <Disclaimer className="mt-10" />
        </div>
      </section>
      <JsonLd data={articleJsonLd(guide)} />
    </>
  );
}
