# 4LLANKE — Website

Marketing website for **4LLANKE** (https://4llanke.app) — AI training & freelancing support.
*Learn. Qualify. Navigate. Grow.*

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and Lucide icons.
Almost everything is a static server component; JavaScript ships only for the navbar, mobile menu,
FAQ accordion, sponsor form, contact form and back-to-top button.

---

## 1. Installation

Requirements: **Node.js 20.9+** (22 LTS recommended) and npm.

```bash
cd 4llanke
npm install
```

## 2. Running locally

```bash
npm run dev          # http://localhost:3000
```

## 3. Building

```bash
npm run typecheck    # TypeScript
npm run lint         # ESLint
npm run build        # production build
npm start            # serve the production build on http://localhost:3000
```

---

## 4. Configuration — one file

**Everything business-related lives in `src/config/business.ts`.** You should never need to
edit components to change content. An empty string `""` means "not configured" — the site hides
or replaces anything empty, so it never shows a broken or invented contact.

| What | Where in `business.ts` |
|---|---|
| WhatsApp number | `businessConfig.contacts.whatsapp` — international format, digits only, e.g. `2547XXXXXXXX` (no `+`, no spaces) |
| Business email | `businessConfig.contacts.email` |
| Domain | `businessConfig.domain` (used for canonical URLs, sitemap, robots, Open Graph) |
| Social links | `businessConfig.socialLinks` — full profile URLs; empty ones are hidden |
| Business descriptions | `businessConfig.description`, `businessConfig.descriptionLong` |
| SEO title / description / keywords | `businessConfig.seo` |
| Prices | `services[n].price` — `{ currency: "KES" \| "USD", amount }` |
| Service descriptions, CTAs, bullets, notes | `services[n]` (`summary`, `description`, `includes`, `notes`, `cta`) |
| WhatsApp message per service | `services[n].whatsappMessage` — **update this too when you change a price** |
| Homepage featured / "Popular" badge | `services[n].showOnHome`, `services[n].featured` |
| Service categories | `serviceCategories` |
| Payment methods & instructions | `businessConfig.paymentMethods` (`enabled`, `description`, `details`) and `businessConfig.paymentNote` |
| Founder information | `businessConfig.founder` (`name`, `role`, `bio[]`, `image`, `experience[]`) — hidden on the live site until `name` is set (a setup hint shows in `npm run dev` only) |
| Testimonials | `businessConfig.testimonials` — the section stays hidden while the array is empty |
| FAQs | `faqs` (homepage) and `contactFaqs` (contact page). The full `/faq` page is in `src/config/faq.ts`, which also generates its FAQPage markup |
| Service pages (`/services/<slug>`) | `services[n].page`: search title, description, heading, who it suits, related guides |
| Guides (`/guides/<slug>`) | One file each in `src/content/guides/`, listed in `index.ts`. Prices come from the catalog. Recheck platform rules regularly, then change `updated` |
| Platforms mentioned | `businessConfig.platforms` |
| Disclaimer | `businessConfig.disclaimer` |
| Contact form mode | `businessConfig.contactForm` (see section 5) |

### WhatsApp behaviour
All WhatsApp links are generated in `src/lib/whatsapp.ts`
(`createWhatsAppLink`, `createServiceInquiry`, `createSponsorInquiry`, `createGeneralInquiry`,
`createContactFormInquiry`) and are URL-encoded `https://wa.me/<number>?text=<message>` links.

**While the number is empty**, no `wa.me` links are rendered. Every WhatsApp button falls back to the
contact form (pre-selecting the service), and the hero button reads "Send Us a Message" instead of
"Talk to Us on WhatsApp". Add the number, rebuild, and every button switches over automatically.

### Founder photo
Put the image in `public/images/` (e.g. `public/images/founder.jpg`) and set
`founder.image: "/images/founder.jpg"`.

### Adding a testimonial
Only add genuine testimonials, with the client's permission:
```ts
testimonials: [
  { name: "Jane W.", role: "AI freelancer, Nairobi", quote: "…", service: "AI Training" },
],
```

### Payment details
`details` on each payment method is **public** — this file is bundled into the browser. Only put
information you'd happily show anyone (e.g. a Till number). Never put PINs, passwords or private keys
here. With `details` empty, the site simply says instructions are shared after confirmation.

---

## 5. Contact form

> **No delivery backend is configured by default.** Out of the box the form runs in `preview` mode:
> it validates input, then clearly tells the visitor their message **has not been sent**, and offers
> a WhatsApp hand-off (when a number is set), an email hand-off (when an email is set), or "copy message".
> It never shows a fake "delivered" confirmation.

The form never asks for platform passwords, verification codes, PINs, bank details or ID documents,
and says so on screen.

### Connecting a backend

The integration point is **`src/app/api/contact/route.ts`**. It already validates input server-side
(shared rules in `src/lib/validation.ts`), has a honeypot field, and returns `501` until delivery exists.

1. Implement `deliver()` in that file. A commented Resend example is included; any provider works
   (Resend, Postmark, SendGrid, Brevo, a CRM API, a Google Sheet webhook…).
2. Add secrets as environment variables — copy `.env.example` to `.env.local` locally and add the same
   variables in Vercel. **Never put API keys in `src/config` or in any client component.**
3. In `src/config/business.ts` set:
   ```ts
   contactForm: { mode: "endpoint", endpoint: "/api/contact" },
   ```
4. The form then shows success **only** when the endpoint returns a 2xx response, and an error state
   (with WhatsApp/email fallback) otherwise.

Alternatively, point `endpoint` at a third-party form service URL (Formspree, Basin, etc.) that accepts JSON.

### Before going live with a backend
- **Rate limiting** — e.g. Upstash Ratelimit or Vercel's firewall rules on `/api/contact`.
- **Abuse prevention** — keep the honeypot; consider Cloudflare Turnstile or hCaptcha.
- **Validation** — server-side validation is already in place; keep it in sync with `validation.ts`.
- **Data minimisation** — deliver to an inbox/CRM; don't store submissions you don't need.
- **Secrets** — environment variables only; rotate keys if ever exposed.

Example environment variables (see `.env.example`):
```
CONTACT_FORM_PROVIDER=resend
RESEND_API_KEY=...
CONTACT_INBOX_EMAIL=...
```

---

## 6. Deployment (Vercel)

1. **Verify locally:** `npm run typecheck && npm run lint && npm run build`.
2. Push the project to a GitHub/GitLab/Bitbucket repository.
3. In Vercel: **Add New → Project**, import the repo. Framework preset "Next.js" is detected
   automatically; leave build command (`next build`) and output settings as default.
4. Environment variables: none are required. Add them only if you connect the contact form backend.
5. Deploy, then check the preview URL (all pages, `/sitemap.xml`, `/robots.txt`).

### Custom domain (4llanke.app)
1. Vercel → Project → **Settings → Domains** → add `4llanke.app` and `www.4llanke.app`.
2. At your domain registrar's DNS settings, add the records Vercel shows. Typically:
   - `A` record, host `@` → `76.76.21.21`
   - `CNAME` record, host `www` → `cname.vercel-dns.com`

   (Always use the exact values Vercel displays for your project — they can differ.)
3. Keep `4llanke.app` redirecting to `www.4llanke.app` (Vercel's default), matching
   `businessConfig.domain`).
4. HTTPS certificates are issued automatically once DNS propagates (minutes to a few hours).
5. Submit `https://www.4llanke.app/sitemap.xml` in Google Search Console.

Other hosts (Netlify, a Node server) also work: run `npm run build` then `npm start`.

---

## 7. Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Home
│   ├── services/[slug]/ guides/[slug]/ faq/
│   ├── services/ about/ how-it-works/ contact/ privacy-policy/ terms/
│   ├── api/contact/route.ts  # Contact-form integration point (returns 501 until configured)
│   ├── not-found.tsx       # Custom 404
│   ├── sitemap.ts robots.ts opengraph-image.tsx apple-icon.tsx icon.svg
│   ├── layout.tsx          # Fonts, global metadata, JSON-LD, navbar/footer shell
│   └── globals.css         # Design tokens (Tailwind v4 @theme) and base styles
├── components/
│   ├── layout/             # Footer, SiteShell, BackToTop
│   ├── navigation/         # Navbar, MobileNav, nav-links
│   ├── sections/           # Hero, FAQ, Trust, Sponsorship, HowItWorks, Testimonials, Founder…
│   ├── services/           # ServiceCard, ServicesGrid, PricingCard, Price
│   ├── contact/            # ContactForm, ContactChannels, PaymentMethods
│   ├── shared/             # Logo, WhatsAppButton, Disclaimer, PageHeader, LegalPage, JsonLd…
│   └── ui/                 # Button, SectionHeading, EmptyState
├── config/business.ts      # ← all business content (faq.ts holds the /faq page)
├── content/guides/         # Guides, one file each
└── lib/                    # whatsapp.ts, validation.ts, seo.ts, utils.ts
```

## 8. Notes

- The Privacy Policy and Terms are plain-language templates and **have not been reviewed by a lawyer**.
  Have them reviewed before relying on them.
- 4LLANKE is presented as independent; platform names are plain text only (no third-party logos).
- Animations respect `prefers-reduced-motion`.
