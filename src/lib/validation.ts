export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  isSponsoring: boolean;
  recipientLocation: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

/** Words that suggest someone is about to paste credentials. */
const CREDENTIAL_RE = /\b(password|passcode|otp|2fa|verification code|pin)\s*[:=]/i;

export const LIMITS = { name: 100, email: 200, phone: 20, message: 2000, recipientLocation: 100 } as const;

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email.trim());
}

export function validateContactForm(v: ContactFormValues): ContactFormErrors {
  const e: ContactFormErrors = {};
  const name = v.name.trim();
  if (!name) e.name = "Please enter your full name.";
  else if (name.length < 2) e.name = "Name looks too short.";
  else if (name.length > LIMITS.name) e.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (v.email.trim().length > LIMITS.email || !isValidEmail(v.email)) e.email = "Please enter a valid email address (e.g. name@example.com).";

  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim()))
    e.phone = "Please enter a valid phone number, including country code if outside Kenya.";

  if (!v.service.trim()) e.service = "Please choose the service you’re interested in.";

  const msg = v.message.trim();
  if (!msg) e.message = "Please tell us briefly how we can help.";
  else if (msg.length < 10) e.message = "Please add a little more detail (at least 10 characters).";
  else if (v.message.length > LIMITS.message) e.message = `Please keep your message under ${LIMITS.message} characters.`;
  else if (CREDENTIAL_RE.test(msg))
    e.message = "Please don’t include passwords, PINs or verification codes. We will never ask for them.";

  if (v.recipientLocation.length > LIMITS.recipientLocation)
    e.recipientLocation = "Please keep this short.";

  return e;
}
