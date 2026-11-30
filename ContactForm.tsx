"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, ClipboardCopy, Loader2, Mail, ShieldAlert, Send } from "lucide-react";
import { businessConfig, services } from "@/config/business";
import { buildContactFormMessage, createContactFormInquiry } from "@/lib/whatsapp";
import { LIMITS, validateContactForm, type ContactFormErrors, type ContactFormValues } from "@/lib/validation";
import { Button, buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { cn, getEmailLink } from "@/lib/utils";

type Status = "idle" | "submitting" | "sent" | "error" | "preview";

const GENERAL = "General inquiry";

const empty: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  isSponsoring: false,
  recipientLocation: "",
};

function FieldLabel({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-heading">
      <span>
        {children}
        {!optional && (
          <span className="text-brand-600" aria-hidden>
            {" "}
            *
          </span>
        )}
      </span>
      {optional && <span className="text-xs font-normal text-body">Optional</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-600">
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

export function ContactForm() {
  const uid = useId();
  const params = useSearchParams();
  const [values, setValues] = useState<ContactFormValues>(empty);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Preselect service / sponsorship from the URL (e.g. /contact?service=ai-training)
  useEffect(() => {
    const slug = params.get("service");
    const svc = services.find((s) => s.slug === slug);
    const sponsor = params.get("sponsor") === "1";
    if (svc || sponsor) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL
      setValues((v) => ({ ...v, service: svc ? svc.title : v.service, isSponsoring: sponsor || v.isSponsoring }));
    }
  }, [params]);

  useEffect(() => {
    if (status === "preview" || status === "sent" || status === "error") resultRef.current?.focus();
  }, [status]);

  const set = <K extends keyof ContactFormValues>(k: K, v: ContactFormValues[K]) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (status !== "idle" && status !== "submitting") setStatus("idle");
    if (touched[k]) setErrors(validateContactForm(next));
  };
  const blur = (k: keyof ContactFormValues) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContactForm(values));
  };

  const messageData = useMemo(
    () => ({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone,
      service: values.service,
      message: values.message,
      isSponsoring: values.isSponsoring,
      recipientLocation: values.recipientLocation,
    }),
    [values],
  );
  const composed = buildContactFormMessage(messageData);
  const waLink = createContactFormInquiry(messageData);
  const mailLink = getEmailLink(`Website inquiry: ${values.service || GENERAL}`, composed);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validateContactForm(values);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, service: true, message: true, recipientLocation: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const honeypot = (new FormData(e.currentTarget).get("company") as string) || "";
    const { mode, endpoint } = businessConfig.contactForm;

    if (mode !== "endpoint" || !endpoint) {
      setStatus("preview");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues(empty);
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const fieldCls = (err?: string) =>
    cn(
      "w-full rounded-xl border-0 bg-white px-4 py-3 text-[0.95rem] text-heading placeholder:text-slate-400 ring-1 transition focus:ring-2 focus:outline-none",
      err ? "ring-red-400 focus:ring-red-500" : "ring-mist-300 hover:ring-slate-400 focus:ring-brand-500",
    );

  const err = (k: keyof ContactFormValues) => (touched[k] ? errors[k] : undefined);
  const errId = (k: string) => `${uid}-${k}-err`;

  const aria = (k: keyof ContactFormValues) => ({
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? errId(k) : undefined,
  });

  return (
    <div className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-mist-200 sm:p-8">
      <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-note`}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor={`${uid}-name`}>Full name</FieldLabel>
            <input
              id={`${uid}-name`}
              name="name"
              autoComplete="name"
              maxLength={LIMITS.name}
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              onBlur={() => blur("name")}
              className={fieldCls(err("name"))}
              required
              {...aria("name")}
            />
            <FieldError id={errId("name")} message={err("name")} />
          </div>
          <div>
            <FieldLabel htmlFor={`${uid}-email`}>Email address</FieldLabel>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={LIMITS.email}
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
              onBlur={() => blur("email")}
              className={fieldCls(err("email"))}
              required
              {...aria("email")}
            />
            <FieldError id={errId("email")} message={err("email")} />
          </div>
          <div>
            <FieldLabel htmlFor={`${uid}-phone`} optional>
              Phone number
            </FieldLabel>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+254…"
              maxLength={LIMITS.phone}
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
              onBlur={() => blur("phone")}
              className={fieldCls(err("phone"))}
              {...aria("phone")}
            />
            <FieldError id={errId("phone")} message={err("phone")} />
          </div>
          <div>
            <FieldLabel htmlFor={`${uid}-service`}>Service of interest</FieldLabel>
            <select
              id={`${uid}-service`}
              name="service"
              value={values.service}
              onChange={(e) => set("service", e.target.value)}
              onBlur={() => blur("service")}
              className={cn(fieldCls(err("service")), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23475569%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10")}
              required
              {...aria("service")}
            >
              <option value="">Select a service…</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title} ({s.price.currency} {s.price.amount.toLocaleString("en-US")})
                </option>
              ))}
              <option value={GENERAL}>{GENERAL} / not sure yet</option>
            </select>
            <FieldError id={errId("service")} message={err("service")} />
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-mist-50 p-4 ring-1 ring-mist-200 transition hover:ring-brand-400">
              <input
                type="checkbox"
                name="isSponsoring"
                checked={values.isSponsoring}
                onChange={(e) => set("isSponsoring", e.target.checked)}
                className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-brand-500"
              />
              <span className="text-sm">
                <span className="font-medium text-heading">This inquiry is for someone I’m sponsoring</span>
                <span className="mt-0.5 block text-body">e.g. a relative in Kenya or elsewhere in Africa. Leave unticked if it’s for you.</span>
              </span>
            </label>
          </div>

          {values.isSponsoring && (
            <div className="sm:col-span-2">
              <FieldLabel htmlFor={`${uid}-recipientLocation`} optional>
                Recipient’s location
              </FieldLabel>
              <input
                id={`${uid}-recipientLocation`}
                name="recipientLocation"
                placeholder="e.g. Nakuru, Kenya"
                maxLength={LIMITS.recipientLocation}
                value={values.recipientLocation}
                onChange={(e) => set("recipientLocation", e.target.value)}
                onBlur={() => blur("recipientLocation")}
                className={fieldCls(err("recipientLocation"))}
                {...aria("recipientLocation")}
              />
              <FieldError id={errId("recipientLocation")} message={err("recipientLocation")} />
            </div>
          )}

          <div className="sm:col-span-2">
            <FieldLabel htmlFor={`${uid}-message`}>Message</FieldLabel>
            <textarea
              id={`${uid}-message`}
              name="message"
              rows={5}
              maxLength={LIMITS.message}
              placeholder="Tell us what you need help with, and which platform (if any) you’re using."
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              onBlur={() => blur("message")}
              className={cn(fieldCls(err("message")), "resize-y")}
              required
              {...aria("message")}
            />
            <div className="flex items-start justify-between gap-4">
              <FieldError id={errId("message")} message={err("message")} />
              <p className="mt-1.5 ml-auto shrink-0 text-xs text-body tabular-nums">
                {values.message.length}/{LIMITS.message}
              </p>
            </div>
          </div>

          {/* Honeypot: hidden from people, catches basic bots */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input type="text" name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </div>

        <p id={`${uid}-note`} className="mt-5 flex gap-2.5 rounded-xl bg-amber-50 p-3.5 text-[0.82rem] leading-relaxed text-amber-900 ring-1 ring-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Never include platform passwords, login or verification codes, PINs, bank details or ID documents. We will never ask for them.
        </p>

        <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden /> {businessConfig.contactForm.mode === "endpoint" ? "Send Message" : "Continue"}
            </>
          )}
        </Button>
      </form>

      <div aria-live="polite" className="empty:hidden">
        {status === "preview" && (
          <div ref={resultRef} tabIndex={-1} className="mt-6 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-100 outline-none sm:p-6">
            <p className="font-display font-semibold text-heading">Your message is ready — it has not been sent yet.</p>
            <p className="mt-2 text-sm leading-relaxed">
              Online form delivery isn’t connected yet, so nothing has been submitted.{" "}
              {waLink || mailLink
                ? "Please send your message using one of the options below — it’s already written for you."
                : "Our direct contact channels are still being set up. Copy your message below and keep it ready — please check back soon."}
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              {waLink && (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className={buttonClasses("whatsapp", "md")}>
                  <WhatsAppIcon /> Send via WhatsApp
                </a>
              )}
              {mailLink && (
                <a href={mailLink} className={buttonClasses("secondary", "md")}>
                  <Mail className="h-4 w-4" aria-hidden /> Send via email
                </a>
              )}
              <Button variant={waLink || mailLink ? "ghost" : "secondary"} onClick={copy}>
                <ClipboardCopy className="h-4 w-4" aria-hidden /> {copied ? "Copied to clipboard" : "Copy message"}
              </Button>
            </div>
          </div>
        )}
        {status === "sent" && (
          <div ref={resultRef} tabIndex={-1} className="mt-6 flex gap-3 rounded-2xl bg-emerald-50 p-5 text-emerald-900 ring-1 ring-emerald-200 outline-none">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">Thank you — we’ve received your message.</p>
              <p className="mt-1 text-sm">We’ll reply using the contact details you provided.</p>
            </div>
          </div>
        )}
        {status === "error" && (
          <div ref={resultRef} tabIndex={-1} className="mt-6 rounded-2xl bg-red-50 p-5 text-red-900 ring-1 ring-red-200 outline-none">
            <p className="flex items-center gap-2 font-semibold">
              <AlertCircle className="h-5 w-5" aria-hidden /> Your message could not be sent.
            </p>
            <p className="mt-1 text-sm">Please try again in a moment{waLink ? ", or send it to us on WhatsApp instead" : ""}.</p>
            {waLink && (
              <a href={waLink} target="_blank" rel="noopener noreferrer" className={buttonClasses("whatsapp", "sm", "mt-3")}>
                <WhatsAppIcon /> Send via WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
