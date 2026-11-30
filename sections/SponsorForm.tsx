"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Globe2, MapPin, PackageCheck, UserRound } from "lucide-react";
import { services } from "@/config/business";
import { buildSponsorMessage, createSponsorInquiry } from "@/lib/whatsapp";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

/**
 * Lets a sponsor compose a WhatsApp inquiry. All fields are optional and
 * nothing is stored — the text simply goes into the WhatsApp message.
 */
export function SponsorForm() {
  const uid = useId();
  const [d, setD] = useState({ sponsorName: "", sponsorCountry: "", recipientLocation: "", serviceTitle: "" });
  const link = createSponsorInquiry(d);
  const preview = buildSponsorMessage(d);

  const field = "w-full rounded-xl border-0 bg-white/[0.06] py-3 pr-3 pl-10 text-[0.95rem] text-white placeholder:text-slate-500 ring-1 ring-white/10 transition focus:bg-white/[0.09] focus:ring-2 focus:ring-cyan-400 focus:outline-none";
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value.slice(0, 80) }));

  const rows = [
    { k: "sponsorName" as const, label: "Your name", ph: "e.g. Grace", icon: UserRound },
    { k: "sponsorCountry" as const, label: "Country you’re contacting us from", ph: "e.g. United Kingdom", icon: Globe2 },
    { k: "recipientLocation" as const, label: "Recipient’s location", ph: "e.g. Kisumu, Kenya", icon: MapPin },
  ];

  return (
    <div className="rounded-3xl bg-ink-900/80 p-5 ring-1 ring-white/10 backdrop-blur sm:p-7">
      <div className="flex items-center justify-between">
        <p className="font-display font-semibold text-white">Sponsorship inquiry</p>
        <span className="font-mono text-[0.65rem] tracking-wider text-slate-400 uppercase">All fields optional</span>
      </div>
      <div className="mt-5 grid gap-4">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.k}>
              <label htmlFor={`${uid}-${r.k}`} className="mb-1.5 block text-sm font-medium text-slate-300">
                {r.label}
              </label>
              <div className="relative">
                <Icon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden />
                <input id={`${uid}-${r.k}`} value={d[r.k]} onChange={set(r.k)} placeholder={r.ph} className={field} autoComplete="off" />
              </div>
            </div>
          );
        })}
        <div>
          <label htmlFor={`${uid}-svc`} className="mb-1.5 block text-sm font-medium text-slate-300">
            Service to sponsor
          </label>
          <div className="relative">
            <PackageCheck className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden />
            <select id={`${uid}-svc`} value={d.serviceTitle} onChange={set("serviceTitle")} className={`${field} appearance-none`}>
              <option value="" className="bg-ink-900">Not sure yet — please advise</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title} className="bg-ink-900">
                  {s.title} — {s.price.currency} {s.price.amount.toLocaleString("en-US")}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <details className="mt-5 rounded-xl bg-white/[0.03] ring-1 ring-white/[0.06]">
        <summary className="cursor-pointer px-4 py-3 text-xs font-medium text-slate-400 hover:text-slate-200">Preview message</summary>
        <pre className="px-4 pb-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-300">{preview}</pre>
      </details>

      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer" className={buttonClasses("light", "lg", "mt-5 w-full")}>
          <WhatsAppIcon className="h-4 w-4 text-[#1f9d55]" /> Sponsor Someone’s Training
        </a>
      ) : (
        <>
          <Link href="/contact?sponsor=1#inquiry" className={buttonClasses("light", "lg", "mt-5 w-full")}>
            Sponsor Someone’s Training <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="mt-3 text-center text-xs text-slate-400">WhatsApp is being set up — you’ll be taken to our contact form.</p>
        </>
      )}
      <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
        No ID documents or payment details needed at this stage.
      </p>
    </div>
  );
}
