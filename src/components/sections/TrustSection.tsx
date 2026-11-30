import { BadgeDollarSign, Compass, GraduationCap, HandHeart, MessageCircle, UserRoundCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const benefits = [
  {
    icon: Compass,
    title: "Practical Guidance",
    body: "We focus on helping clients understand how platforms and AI training workflows operate.",
  },
  {
    icon: UserRoundCheck,
    title: "Personalized Assistance",
    body: "Our support is tailored to the individual’s needs and challenges.",
  },
  {
    icon: BadgeDollarSign,
    title: "Transparent Pricing",
    body: "Clients can see our service prices before contacting us.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    body: "We explain requirements, processes, and next steps without unnecessary complexity.",
  },
  {
    icon: GraduationCap,
    title: "Learning-Focused Support",
    body: "Our goal is to help clients develop their understanding rather than make unrealistic promises.",
  },
  {
    icon: HandHeart,
    title: "Accessible Support",
    body: "Clients can contact us easily and receive guidance on the service they need.",
  },
];

/** "Why Choose / Why Work With 4LLANKE?" bento grid. */
export function TrustSection({ title = "Why Choose 4LLANKE?" }: { title?: string }) {
  return (
    <section aria-labelledby="trust-title" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="trust-title"
          eyebrow="Why 4LLANKE"
          title={title}
          description="Honest, practical support from people who understand AI training work — with no inflated promises."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            const span = i < 2 ? "lg:col-span-3" : i < 5 ? "lg:col-span-2" : "sm:col-span-2 lg:col-span-6";
            return (
              <li
                key={b.title}
                className={cn(
                  "group relative overflow-hidden rounded-3xl p-7 ring-1 transition-all duration-300",
                  span,
                  i === 0
                    ? "bg-ink-950 text-slate-300 ring-ink-800"
                    : i === 5
                      ? "bg-gradient-to-r from-brand-50 to-white ring-brand-100"
                      : "bg-mist-50 ring-mist-200 hover:bg-white hover:shadow-card",
                )}
              >
                {i === 0 && <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-70" />}
                <div className={cn("relative", i === 5 && "sm:flex sm:items-center sm:gap-6")}>
                  <span
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-2xl",
                      i === 0 ? "bg-brand-500 text-white" : "bg-white text-brand-600 ring-1 ring-mist-200",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className={cn(i === 5 && "sm:[&>h3]:mt-0")}>
                    <h3 className={cn("mt-6 text-lg font-semibold", i === 0 && "text-white")}>{b.title}</h3>
                    <p className={cn("mt-2 leading-relaxed", i === 0 ? "text-slate-300" : "text-body")}>{b.body}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
