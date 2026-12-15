import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { businessConfig } from "@/config/business";
import { SiteShell } from "@/components/layout/SiteShell";
import { AnalyticsEvents } from "@/components/shared/AnalyticsEvents";
import { JsonLd } from "@/components/shared/JsonLd";
import { organizationJsonLd } from "@/lib/seo";

/**
 * Self-hosted, latin-only variable fonts. next/font preloads Sora and Inter so they download in
 * parallel with the CSS instead of after it (one less network round trip on slow connections).
 */
const sora = localFont({
  src: "./fonts/sora-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-sora",
});
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});
const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains-mono",
  preload: false,
});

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
    <html lang="en-KE" className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
        <AnalyticsEvents />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
