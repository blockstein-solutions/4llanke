import { NextResponse } from "next/server";
import { validateContactForm, type ContactFormValues } from "@/lib/validation";

/**
 * CONTACT FORM INTEGRATION POINT
 * ─────────────────────────────────────────────────────────────────────────
 * No delivery backend is configured. This route validates input server-side
 * and returns 501 (Not Implemented) until you add delivery below.
 *
 * To enable:
 *  1. Implement `deliver()` (email provider, CRM, Google Sheet, etc.).
 *     Keep API keys in environment variables (never in src/config).
 *  2. In src/config/business.ts set:
 *       contactForm: { mode: "endpoint", endpoint: "/api/contact" }
 *  3. Add rate limiting before going live (see README).
 */

export const runtime = "nodejs";

async function deliver(data: ContactFormValues): Promise<boolean> {
  // Example (Resend):
  // const res = await fetch("https://api.resend.com/emails", {
  //   method: "POST",
  //   headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     from: "4LLANKE Website <website@4llanke.app>",
  //     to: process.env.CONTACT_INBOX_EMAIL,
  //     reply_to: data.email,
  //     subject: `Website inquiry: ${data.service}`,
  //     text: `${data.name} <${data.email}> ${data.phone}\nSponsoring: ${data.isSponsoring}\n\n${data.message}`,
  //   }),
  // });
  // return res.ok;
  void data;
  return false;
}

export async function POST(req: Request) {
  let body: Partial<ContactFormValues> & { company?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without delivering them.
  if (body.company) return NextResponse.json({ ok: true });

  const values: ContactFormValues = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    service: String(body.service ?? ""),
    message: String(body.message ?? ""),
    isSponsoring: Boolean(body.isSponsoring),
    recipientLocation: String(body.recipientLocation ?? ""),
  };
  const errors = validateContactForm(values);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const delivered = await deliver(values);
  if (!delivered) {
    return NextResponse.json({ ok: false, error: "Contact form delivery is not configured." }, { status: 501 });
  }
  return NextResponse.json({ ok: true });
}
