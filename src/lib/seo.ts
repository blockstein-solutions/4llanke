import type { Metadata } from "next";
import { businessConfig, services, type FAQ, type Service } from "@/config/business";
import { absoluteUrl } from "./utils";

/** Build per-page metadata with canonical URL and social tags. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${businessConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // Next.js replaces (not merges) these objects per page, so shared fields must be repeated here.
    openGraph: {
      type: "website",
      siteName: businessConfig.name,
      locale: "en_KE",
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [absoluteUrl("/opengraph-image")] },
  };
}

/** Truthful structured data: business identity + listed services and prices only. */
export function organizationJsonLd() {
  const sameAs = Object.values(businessConfig.socialLinks).filter((v) => v.trim());
  const email = businessConfig.contacts.email.trim();
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${businessConfig.domain}/#organization`,
    name: businessConfig.name,
    url: businessConfig.domain,
    slogan: businessConfig.tagline,
    description: businessConfig.description,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    areaServed: [{ "@type": "Country", name: "Kenya" }, { "@type": "Place", name: "Africa" }, { "@type": "Place", name: "Worldwide" }],
    ...(email ? { email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI training and freelancing support services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        price: s.price.amount,
        priceCurrency: s.price.currency,
        url: absoluteUrl(`/services/${s.slug}`),
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function serviceJsonLd(s: Service) {
  const url = absoluteUrl(`/services/${s.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: s.title,
    description: s.page.metaDescription,
    url,
    provider: { "@id": `${businessConfig.domain}/#organization` },
    offers: { "@type": "Offer", price: s.price.amount, priceCurrency: s.price.currency, url },
  };
}

/** Must be given exactly the questions and answers shown on the page. */
export function faqJsonLd(items: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleJsonLd(g: { title: string; metaDescription: string; slug: string; published: string; updated: string }) {
  const url = absoluteUrl(`/guides/${g.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl("/opengraph-image"),
    datePublished: g.published,
    dateModified: g.updated,
    inLanguage: "en-KE",
    author: { "@type": "Person", name: "Allano", url: absoluteUrl("/about") },
    publisher: { "@id": `${businessConfig.domain}/#organization` },
  };
}
