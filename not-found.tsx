import { ArrowLeft, Compass } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink-950 pt-28 pb-20">
      <div aria-hidden className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <div className="container-page text-center">
        <p className="font-display text-[7rem] leading-none font-semibold tracking-tighter text-transparent [-webkit-text-stroke:1.5px_rgb(40_197_255/0.6)] sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">This page took a wrong turn</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-slate-300">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="light">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </ButtonLink>
          <ButtonLink href="/services" variant="outlineLight">
            <Compass className="h-4 w-4" aria-hidden /> Explore services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
