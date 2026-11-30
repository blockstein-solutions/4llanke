import { ImageResponse } from "next/og";
import { businessConfig } from "@/config/business";

export const alt = "4LLANKE — AI Training & Freelancing Support";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, #1a3f9e 0%, #0D1728 40%, #08111F 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#165DFF,#1FA8F5)" }}>
            <svg viewBox="0 0 32 32" width="72" height="72">
              <path d="M19 7.5 9 20h11.5M19 7.5V25" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="23.6" cy="20" r="2.4" fill="#BFF0FF" />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 4 }}>{businessConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, maxWidth: 950, letterSpacing: -1.5 }}>
            AI Training &amp; Freelancing Support
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#94a3b8", maxWidth: 950 }}>
            Practical training, onboarding guidance, tasking support & CV preparation.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#28C5FF" }}>
          <span>{businessConfig.tagline}</span>
          <span style={{ color: "#cbd5e1" }}>{new URL(businessConfig.domain).host}</span>
        </div>
      </div>
    ),
    size,
  );
}
