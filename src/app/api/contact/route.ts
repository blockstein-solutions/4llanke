import { NextResponse } from "next/server";
import { services } from "@/config/business";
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

/** Generous for a full form (2,000-character message), far below the platform default. */
const MAX_BODY_BYTES = 16_000;
const ALLOWED_SERVICES = new Set<string>([...services.map((s) => s.title), "General inquiry"]);

const reject = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

/** Reads the body, giving up as soon as it passes the limit. */
async function readLimited(req: Request): Promise<string | null> {
  const reader = req.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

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
  // Browsers send Origin on cross-site POSTs; refuse other sites submitting this form.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reject(403, "Forbidden");
  if (!req.headers.get("content-type")?.startsWith("application/json")) return reject(415, "Expected JSON");

  const raw = await readLimited(req);
  if (raw === null) return reject(413, "Request too large");

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return reject(400, "Invalid JSON");
    body = parsed as Record<string, unknown>;
  } catch {
    return reject(400, "Invalid JSON");
  }

  // Honeypot: silently accept bot submissions without delivering them.
  if (body.company) return NextResponse.json({ ok: true });

  // Anything that isn't a string is treated as empty, so validation rejects it.
  const text = (v: unknown) => (typeof v === "string" ? v : "");

  const values: ContactFormValues = {
    name: text(body.name),
    email: text(body.email),
    phone: text(body.phone),
    service: text(body.service),
    message: text(body.message),
    isSponsoring: body.isSponsoring === true,
    recipientLocation: text(body.recipientLocation),
  };
  const errors = validateContactForm(values);
  if (values.service && !ALLOWED_SERVICES.has(values.service)) errors.service = "Please choose a listed service.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const delivered = await deliver(values);
  if (!delivered) {
    return NextResponse.json({ ok: false, error: "Contact form delivery is not configured." }, { status: 501 });
  }
  return NextResponse.json({ ok: true });
}
