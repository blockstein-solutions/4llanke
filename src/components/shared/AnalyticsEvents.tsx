"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

/**
 * Vercel Web Analytics (cookie-free) plus one custom event:
 * "whatsapp_click" fires whenever a visitor taps any wa.me link, tagged with
 * the service (data-service) so you can see which services get the most interest.
 * No personal data or message text is recorded.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href^='https://wa.me/']");
      if (!a) return;
      const service = a.getAttribute("data-service") || "general";
      const page = window.location.pathname;
      track("whatsapp_click", { service, page });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <Analytics />;
}
