import { businessConfig, type Service } from "@/config/business";

/**
 * WhatsApp link helpers.
 * All functions return `null` when no WhatsApp number is configured in
 * src/config/business.ts — callers must render a fallback instead of a link.
 */

export function getWhatsAppNumber(): string | null {
  const digits = businessConfig.contacts.whatsapp.replace(/\D/g, "");
  // E.164 numbers are 8–15 digits. Anything else is treated as not configured.
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export function isWhatsAppConfigured() {
  return getWhatsAppNumber() !== null;
}

export function createWhatsAppLink(message: string): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  const text = message.trim();
  return text ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : `https://wa.me/${number}`;
}

export function buildGeneralInquiryMessage(): string {
  const host = new URL(businessConfig.domain).host;
  return [
    `${businessConfig.contacts.whatsappGreeting},`,
    "",
    `I found you through ${host} and I'd like to get started.`,
    "",
    "Service: AI Training (KES 2,000) / Platform Onboarding (KES 2,000) / One-on-One Consultation (KES 1,000)",
    "My level: Complete beginner / Already have an Outlier or Handshake AI account",
    "",
    "Please confirm availability, requirements, and next steps.",
    "Thank you!",
  ].join("\n");
}

export function createGeneralInquiry(message?: string): string | null {
  return createWhatsAppLink(message?.trim() || buildGeneralInquiryMessage());
}

export function createServiceInquiry(service: Pick<Service, "whatsappMessage">): string | null {
  return createWhatsAppLink(service.whatsappMessage);
}

export interface SponsorDetails {
  sponsorName?: string;
  sponsorCountry?: string;
  recipientLocation?: string;
  serviceTitle?: string;
}

export function buildSponsorMessage(d: SponsorDetails = {}): string {
  const line = (label: string, v?: string) => `${label}: ${v?.trim() ? v.trim() : "—"}`;
  return [
    `${businessConfig.contacts.whatsappGreeting}, I would like to sponsor a service for someone.`,
    "",
    line("My name", d.sponsorName),
    line("I am contacting you from", d.sponsorCountry),
    line("Recipient's location", d.recipientLocation),
    line("Service I'd like to sponsor", d.serviceTitle),
    "",
    "Kindly share the next steps.",
  ].join("\n");
}

export function createSponsorInquiry(details: SponsorDetails = {}): string | null {
  return createWhatsAppLink(buildSponsorMessage(details));
}

export interface ContactFormMessage {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  isSponsoring?: boolean;
  recipientLocation?: string;
}

export function buildContactFormMessage(d: ContactFormMessage): string {
  const lines = [
    `${businessConfig.contacts.whatsappGreeting}, I'm reaching out via your website.`,
    "",
    `Name: ${d.name}`,
    `Email: ${d.email}`,
  ];
  if (d.phone?.trim()) lines.push(`Phone: ${d.phone.trim()}`);
  if (d.service?.trim()) lines.push(`Service: ${d.service.trim()}`);
  lines.push(`Inquiry for: ${d.isSponsoring ? "Someone I'm sponsoring" : "Myself"}`);
  if (d.isSponsoring && d.recipientLocation?.trim()) lines.push(`Recipient's location: ${d.recipientLocation.trim()}`);
  lines.push("", d.message.trim());
  return lines.join("\n");
}

export function createContactFormInquiry(d: ContactFormMessage): string | null {
  return createWhatsAppLink(buildContactFormMessage(d));
}
