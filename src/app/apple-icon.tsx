import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg,#165DFF,#1FA8F5)" }}>
        <svg viewBox="0 0 32 32" width="180" height="180">
          <path d="M19 7.5 9 20h11.5M19 7.5V25" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23.6" cy="20" r="2.4" fill="#BFF0FF" />
        </svg>
      </div>
    ),
    size,
  );
}
