import type { ReactNode } from "react";

/** Dark header band used at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950 pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden className="bg-grid-dark mask-fade-b absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-52 right-[-20%] -z-10 h-[38rem] w-[38rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-500)_32%,transparent),transparent)]"
      />
      <div aria-hidden className="absolute bottom-0 left-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
      <div className="container-page">
        <p className="eyebrow mb-5 flex items-center gap-2 text-cyan-300">
          <span aria-hidden className="h-px w-6 bg-cyan-400/60" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">{title}</h1>
        {description && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</div>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
