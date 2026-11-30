import Image from "next/image";
import { UserRound } from "lucide-react";
import { businessConfig } from "@/config/business";
import { EmptyState } from "@/components/ui/EmptyState";

/**
 * Founder story block. Fill `businessConfig.founder` to show it.
 * While empty it renders nothing in production, and a configuration hint in development.
 */
export function FounderSection() {
  const f = businessConfig.founder;
  if (!f.name.trim()) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <section className="bg-white pb-8">
        <div className="container-page">
          <EmptyState icon={UserRound} title="Founder section (visible in development only)">
            Add your name, biography, photo and experience in <code>src/config/business.ts → founder</code> and this section will appear on
            the live site.
          </EmptyState>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="founder-title" className="bg-white py-20 sm:py-28">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-950 ring-1 ring-mist-200">
            {f.image ? (
              <Image src={f.image} alt={`${f.name}, ${f.role} of ${businessConfig.name}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-cyan-300">
                <UserRound className="h-16 w-16" aria-hidden />
              </div>
            )}
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-2 text-brand-600">
            <span aria-hidden className="h-px w-6 bg-brand-500/50" />
            Meet the founder
          </p>
          <h2 id="founder-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
            {f.name}
          </h2>
          <p className="mt-1 text-lg text-brand-600">{f.role}, {businessConfig.name}</p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            {f.bio.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          {f.experience.length > 0 && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {f.experience.map((e) => (
                <li key={e} className="rounded-2xl bg-mist-50 p-4 text-sm text-heading/85 ring-1 ring-mist-200">
                  {e}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
