import { businessConfig, type Service } from "@/config/business";

/** Tiny className joiner (avoids an extra dependency). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: Service["price"]) {
  return `${price.currency} ${price.amount.toLocaleString("en-US")}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, businessConfig.domain).toString();
}

export function hasValue(v: string | undefined | null): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export function getEmailLink(subject?: string, body?: string) {
  const email = businessConfig.contacts.email.trim();
  if (!email) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString().replace(/\+/g, "%20");
  return `mailto:${email}${qs ? `?${qs}` : ""}`;
}

export function getConfiguredSocials() {
  const labels: Record<keyof typeof businessConfig.socialLinks, string> = {
    instagram: "Instagram",
    tiktok: "TikTok",
    facebook: "Facebook",
    linkedin: "LinkedIn",
    x: "X",
  };
  return (Object.keys(labels) as Array<keyof typeof labels>)
    .filter((k) => hasValue(businessConfig.socialLinks[k]))
    .map((k) => ({ id: k, label: labels[k], href: businessConfig.socialLinks[k] }));
}
