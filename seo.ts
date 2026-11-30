import type { Metadata } from "next";
import { businessConfig, services } from "@/config/business";
import { absoluteUrl } from "./utils";

/** Build per-page metadata with canonical URL and social tags. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${businessConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: absoluteUrl(path) },
    twitter: { title: fullTitle, description },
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
    address: { "@type": "PostalAddress", addressCountry: "KE" },
    areaServed: [{ "@type": "Country", name: "Kenya" }, { "@type": "Place", name: "Africa" }],
    ...(email ? { email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AI training and freelancing support services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        price: s.price.amount,
        priceCurrency: s.price.currency,
        url: absoluteUrl(`/services#${s.slug}`),
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
  };
}
