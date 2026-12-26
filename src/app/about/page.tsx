import { BookOpen, Compass, FileCheck2, Globe2, HeartHandshake, Map, MessagesSquare, Scale, Target, Users } from "lucide-react";
import { businessConfig } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustSection } from "@/components/sections/TrustSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { Disclaimer } from "@/components/shared/Disclaimer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "4LLANKE is an AI training and freelancing support initiative based in Nairobi, Kenya, helping people understand and navigate legitimate AI training work.",
  path: "/about",
});

const helps = [
  { icon: BookOpen, title: "Understand AI training work", body: "What the work involves, how platforms operate and what quality looks like." },
  { icon: Map, title: "Prepare for onboarding", body: "Registration requirements, profile setup, assessments and onboarding instructions." },
  { icon: Compass, title: "Navigate task workflows", body: "Dashboards, task instructions and appropriate completion practices." },
  { icon: FileCheck2, title: "Present themselves well", body: "A professional CV suited to AI training and remote work applications." },
];

const approach = [
  { n: "01", title: "Education first", body: "We teach how things work so you can make informed decisions and work independently." },
  { n: "02", title: "Honest about limits", body: "Platforms control eligibility, approvals, tasks and pay. We say so plainly — before you pay." },
  { n: "03", title: "Within the rules", body: "Everything we do respects platform terms, identity checks and location eligibility." },
  { n: "04", title: "Personal and practical", body: "Real conversations about your situation, not generic scripts." },
];

export default function AboutPage() {
  const [, ...more] = businessConfig.descriptionLong;
  return (
    <>
      <PageHeader eyebrow="About 4LLANKE" title="Making AI freelancing easier to understand — honestly." description={businessConfig.description} />

      {/* Who we are + Mission */}
      <section aria-labelledby="who-title" className="bg-white py-20 sm:py-28">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="who-title" eyebrow="Who we are" title="An AI training and freelancing support initiative, based in Nairobi, Kenya" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {more.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                The AI training industry is growing quickly, but it can be confusing — unfamiliar platforms, detailed guidelines,
                assessments and eligibility rules. We exist to make that landscape clearer.
              </p>
              <p>
                We are based in Nairobi and work with clients online, in Kenya and abroad. Most services are priced in Kenya shillings and can
                be paid by M-Pesa. Bank transfer and cryptocurrency are available for sponsors overseas.
              </p>
            </div>
          </div>
          <aside className="on-dark relative overflow-hidden rounded-[2rem] bg-ink-950 p-8 lg:col-span-5 lg:self-start" aria-labelledby="mission-title">
            <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-70" />
            <div aria-hidden className="absolute -top-32 -right-32 h-80 w-80 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-500)_38%,transparent),transparent)]" />
            <div className="relative">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500 text-white">
                <Target className="h-5 w-5" aria-hidden />
              </span>
              <h2 id="mission-title" className="mt-6 text-2xl font-semibold text-white">
                Our mission
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                To make AI freelancing education and legitimate opportunities easier to understand and navigate for individuals across
                Africa.
              </p>
              <p className="mt-6 font-display text-sm tracking-wide text-cyan-300">{businessConfig.tagline}</p>
            </div>
          </aside>
        </div>
      </section>

      <FounderSection />

      {/* What we help people do */}
      <section aria-labelledby="help-title" className="bg-mist-50 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading id="help-title" eyebrow="What we do" title="What we help people do" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {helps.map((h) => {
              const Icon = h.icon;
              return (
                <li key={h.title} className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-mist-200">
                  <Icon className="h-6 w-6 text-brand-500" aria-hidden />
                  <h3 className="mt-5 font-semibold">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{h.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="bg-white py-20 sm:py-28">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="approach-title" eyebrow="Our approach" title="How we work" description="Four principles that shape every service we offer." />
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-mist-200 ring-1 ring-mist-200 sm:grid-cols-2 lg:col-span-8">
            {approach.map((a) => (
              <li key={a.n} className="bg-white p-7">
                <span className="font-mono text-sm text-brand-600">{a.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 leading-relaxed">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we serve */}
      <section aria-labelledby="serve-title" className="on-dark relative overflow-hidden bg-ink-900 py-20 sm:py-28">
        <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
        <div className="container-page relative">
          <SectionHeading id="serve-title" eyebrow="Who we serve" title="Two kinds of clients, one goal" tone="light" />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10 sm:p-9">
              <Users className="h-7 w-7 text-cyan-300" aria-hidden />
              <h3 className="mt-6 text-2xl font-semibold text-white">AI freelancers in Kenya & across Africa</h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                People who want to understand AI training work, prepare for legitimate remote opportunities, or who already have platform
                accounts and need help with dashboards, workflows, assessments and quality expectations.
              </p>
              <ButtonLink href="/services" variant="outlineLight" size="sm" className="mt-7">
                See services
              </ButtonLink>
            </article>
            <article className="rounded-3xl bg-gradient-to-br from-brand-600/30 to-white/[0.03] p-7 ring-1 ring-brand-400/30 sm:p-9">
              <Globe2 className="h-7 w-7 text-cyan-300" aria-hidden />
              <h3 className="mt-6 text-2xl font-semibold text-white">Diaspora & international sponsors</h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                People abroad who want to sponsor AI training, CV preparation, onboarding guidance or a consultation for a relative or someone
                they support in Kenya or elsewhere in Africa.
              </p>
              <ButtonLink href="/#sponsor" variant="light" size="sm" className="mt-7">
                Sponsor someone
              </ButtonLink>
            </article>
          </div>
        </div>
      </section>

      {/* Trust & transparency */}
      <TrustSection title="Why Work With 4LLANKE?" />
      <section aria-labelledby="transparency-title" className="bg-white pb-20 sm:pb-28">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 rounded-[2rem] bg-mist-50 p-7 ring-1 ring-mist-200 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Scale className="h-7 w-7 text-brand-500" aria-hidden />
              <h2 id="transparency-title" className="mt-5 text-2xl font-semibold sm:text-3xl">
                Trust and transparency
              </h2>
              <p className="mt-3 leading-relaxed">We’d rather lose a sale than make a promise we can’t keep.</p>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: HeartHandshake, t: "We provide education, guidance and workflow support." },
                  { icon: Scale, t: "We do not guarantee approvals, tasks, earnings or employment." },
                  { icon: MessagesSquare, t: "We never request passwords, login codes or PINs." },
                  { icon: FileCheck2, t: "We never sell, rent or share platform accounts." },
                ].map(({ icon: I, t }) => (
                  <li key={t} className="flex gap-3 rounded-2xl bg-white p-4 text-sm text-heading/85 ring-1 ring-mist-200">
                    <I className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <Disclaimer />
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
