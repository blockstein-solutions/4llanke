/** Minimal monochrome social glyphs (lucide v1 no longer ships brand icons). */
export function SocialIcon({ id, className = "h-4 w-4" }: { id: string; className?: string }) {
  const common = { className, "aria-hidden": true, fill: "currentColor", viewBox: "0 0 24 24" } as const;
  switch (id) {
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M16.6 3c.4 2.2 1.8 3.7 4 4v3.1c-1.5 0-2.9-.4-4-1.1v6.3A5.7 5.7 0 1 1 11 9.6v3.2a2.6 2.6 0 1 0 2.4 2.6V3h3.2Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4c-2.3 0-3.8 1.4-3.8 3.9v2.6H8v3h2.5V21h3Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M6.9 8.5H3.6V20h3.3V8.5ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3.1-1.7-5.1-4.4-5.1-1.5 0-2.5.8-3 1.5V8.5H9.8V20h3.3v-6c0-1.5.6-2.6 2-2.6s1.9 1 1.9 2.6v6h3.4v-6.6Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
        </svg>
      );
    default:
      return null;
  }
}
