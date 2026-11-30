import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Shared layout for Privacy Policy and Terms: table of contents + readable prose. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={intro} />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="eyebrow text-[0.68rem] text-body">On this page</p>
              <ol className="mt-4 space-y-2 border-l border-mist-200 text-sm">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-0.5 pl-4 hover:border-brand-500 hover:text-brand-600">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <article className="max-w-3xl lg:col-span-9">
            <p className="rounded-2xl bg-mist-50 p-4 text-sm ring-1 ring-mist-200">
              Last updated: {updated}. This is a plain-language document prepared for transparency. It has not been reviewed by a lawyer
              and may be updated as our services evolve.
            </p>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="mt-12">
                <h2 id={`${s.id}-h`} className="text-2xl font-semibold">
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{s.body}</div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
