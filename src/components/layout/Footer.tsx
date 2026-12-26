import Link from "next/link";
import { Mail, MapPin, MessageSquareText } from "lucide-react";
import { businessConfig, services } from "@/config/business";
import { Logo } from "@/components/shared/Logo";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { navLinks } from "@/components/navigation/nav-links";
import { createGeneralInquiry } from "@/lib/whatsapp";
import { getConfiguredSocials, getEmailLink } from "@/lib/utils";

export function Footer() {
  const wa = createGeneralInquiry();
  const mail = getEmailLink();
  const socials = getConfiguredSocials();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-ink-950 text-slate-400">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      <div className="container-page pt-16 pb-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 font-display text-sm font-medium tracking-wide text-white/90">{businessConfig.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">{businessConfig.description}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Based in {businessConfig.location}, working online with clients in Kenya and abroad. M-Pesa accepted.
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2" aria-label="Social media">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${businessConfig.name} on ${s.label}`}
                      className="grid h-9 w-9 place-items-center rounded-full text-slate-300 ring-1 ring-white/10 transition hover:text-white hover:ring-white/40"
                    >
                      <SocialIcon id={s.id} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="eyebrow text-slate-500">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/faq" className="transition hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-slate-500">Services</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-slate-500">Contact</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                      <WhatsAppIcon /> WhatsApp
                    </a>
                  </li>
                )}
                {mail && (
                  <li>
                    <a href={mail} className="inline-flex items-center gap-2 break-all transition hover:text-white">
                      <Mail className="h-4 w-4 shrink-0" aria-hidden /> {businessConfig.contacts.email}
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/contact#inquiry" className="inline-flex items-center gap-2 transition hover:text-white">
                    <MessageSquareText className="h-4 w-4" aria-hidden /> Contact form
                  </Link>
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden /> {businessConfig.location}
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <Disclaimer tone="dark" className="mt-14" />

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {businessConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
