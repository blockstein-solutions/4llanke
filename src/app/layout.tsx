import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { businessConfig } from "@/config/business";
import { SiteShell } from "@/components/layout/SiteShell";
import { AnalyticsEvents } from "@/components/shared/AnalyticsEvents";
import { JsonLd } from "@/components/shared/JsonLd";
import { organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.domain),
  title: { default: businessConfig.seo.title, template: `%s | ${businessConfig.name}` },
  description: businessConfig.seo.description,
  keywords: businessConfig.seo.keywords,
  applicationName: businessConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: businessConfig.name,
    locale: "en_KE",
    url: businessConfig.domain,
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: businessConfig.seo.title,
    description: businessConfig.seo.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#08111F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <body>
        <SiteShell>{children}</SiteShell>
        <AnalyticsEvents />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
