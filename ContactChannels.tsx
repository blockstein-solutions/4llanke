import { Clock, Mail, MapPin } from "lucide-react";
import { businessConfig } from "@/config/business";
import { createGeneralInquiry } from "@/lib/whatsapp";
import { getConfiguredSocials, getEmailLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { SocialIcon } from "@/components/shared/SocialIcon";

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-cyan-300 ring-1 ring-white/10">{icon}</span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <div className="mt-0.5 text-white">{children}</div>
      </div>
    </li>
  )}


/** Contact channel list. Unconfigured channels show a neutral "coming soon" state, never a fake destination. */
export function ContactChannels() {
  const wa = createGeneralInquiry();
  const mail = getEmailLink();
  const socials = getConfiguredSocials();

  return (
    <div>
      <ul className="divide-y divide-white/[0.07]">
        <Row icon={<WhatsAppIcon className="h-5 w-5" />} title="WhatsApp">
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:text-cyan-300 hover:underline">
              Chat with us on WhatsApp
            </a>
          ) : (
            <span className="text-slate-300">
              Number coming soon — <a href="#inquiry" className="text-cyan-300 underline underline-offset-4">use the form</a> for now.
            </span>
          )}
        </Row>
        <Row icon={<Mail className="h-5 w-5" aria-hidden />} title="Email">
          {mail ? (
            <a href={mail} className="font-semibold break-all underline-offset-4 hover:text-cyan-300 hover:underline">
              {businessConfig.contacts.email}
            </a>
          ) : (
            <span className="text-slate-300">Business email coming soon.</span>
          )}
        </Row>
        <Row icon={<MapPin className="h-5 w-5" aria-hidden />} title="Location">
          <span className="font-semibold">{businessConfig.location}</span>
          <span className="block text-sm text-slate-400">Serving clients across Africa and the diaspora remotely.</span>
        </Row>
        <Row icon={<Clock className="h-5 w-5" aria-hidden />} title="Response">
          <span className="text-sm text-slate-300">{businessConfig.contacts.responseNote}</span>
        </Row>
      </ul>
      {socials.length > 0 && (
        <div className="mt-6 border-t border-white/[0.07] pt-6">
          <p className="text-sm font-medium text-slate-400">Follow us</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-slate-200 ring-1 ring-white/15 hover:ring-white/40"
                >
                  <SocialIcon id={s.id} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
