import { serviceCategories, services } from "@/config/business";
import { ServiceCard } from "./ServiceCard";

/** All services grouped by category. */
export function ServicesGrid() {
  return (
    <div className="space-y-20">
      {serviceCategories.map((cat, i) => {
        const items = services.filter((s) => s.category === cat.id);
        if (!items.length) return null;
        return (
          <section key={cat.id} id={cat.id} aria-labelledby={`cat-${cat.id}`} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-xs text-brand-600">Category {String(i + 1).padStart(2, "0")}</p>
                <h2 id={`cat-${cat.id}`} className="mt-3 text-2xl font-semibold sm:text-3xl">
                  {cat.label}
                </h2>
                <p className="mt-3 max-w-sm leading-relaxed">{cat.blurb}</p>
                <p className="mt-4 text-sm text-body/80">
                  {items.length} {items.length === 1 ? "service" : "services"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
              {items.map((s) => (
                <ServiceCard key={s.slug} service={s} className={items.length === 1 ? "md:col-span-2" : undefined} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
