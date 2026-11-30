import { businessConfig } from "@/config/business";

export function Introduction() {
  const [first, ...rest] = businessConfig.descriptionLong;
  return (
    <section aria-labelledby="intro-title" className="relative bg-white py-20 sm:py-28">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-2 text-brand-600">
            <span aria-hidden className="h-px w-6 bg-brand-500/50" />
            What we do
          </p>
          <h2 id="intro-title" className="mt-4 text-[2rem] leading-[1.1] font-semibold sm:text-[2.75rem]">
            Making AI Opportunities Easier to Navigate
          </h2>
          <p className="mt-6 font-display text-lg font-medium tracking-wide text-brand-600">{businessConfig.tagline}</p>
        </div>
        <div className="lg:col-span-7">
          <p className="font-display text-xl leading-[1.55] font-normal text-heading sm:text-2xl">{first}</p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-mist-200 ring-1 ring-mist-200 sm:grid-cols-3">
            {[
              ["Learn", "How AI training work and platforms actually operate."],
              ["Qualify", "Prepare your profile, CV and onboarding properly."],
              ["Navigate", "Understand workflows, quality rules and next steps."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-5">
                <dt className="font-display font-semibold text-heading">{t}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
