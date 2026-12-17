import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";

// Shared bits for the Option C landing page. Breakpoints follow the design:
// 600, 900 and 1200px. Colours are CSS variables set by the route's layout.

export function Wrap({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto max-w-[1180px] px-5 min-[600px]:px-8 min-[1200px]:px-12 ${className}`}>{children}</div>;
}

type Variant = "wa" | "ghost" | "navyGhost";
const base =
  "inline-flex min-h-12 items-center justify-center gap-[9px] whitespace-nowrap rounded-full border px-[22px] text-[15px] leading-none font-medium tracking-[.02em] no-underline transition-[background-color,color,border-color,transform] duration-200 active:scale-[.98] cursor-pointer";
const variants: Record<Variant, string> = {
  wa: "border-transparent bg-(--lc-wa) font-semibold text-(--lc-wa-ink) shadow-[0_8px_24px_-10px_rgba(37,211,102,.7)] hover:bg-[#3ee07b]",
  ghost:
    "border-[rgba(251,248,244,.7)] bg-[rgba(38,41,57,.25)] text-(--lc-paper) backdrop-blur-[6px] hover:border-(--lc-paper) hover:bg-(--lc-paper) hover:text-(--lc-navy)",
  navyGhost: "border-(--lc-navy) bg-transparent text-(--lc-navy) hover:bg-(--lc-navy) hover:text-(--lc-paper)",
};
export const cbtn = (variant: Variant, extra = "") => `${base} ${variants[variant]} ${extra}`;

export const eyebrow = "text-[11.5px] leading-[1.3] font-medium tracking-[.22em] uppercase";

function Icon({ d, className = "h-[18px] w-[18px]" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`flex-none ${className}`}>
      <path d={d} />
    </svg>
  );
}

export const WaIcon = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z"
  />
);
export const PhoneIcon = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
  />
);
export const PlayIcon = ({ className }: { className?: string }) => <Icon className={className} d="M8 5.2v13.6L19 12 8 5.2Z" />;
export const DownIcon = ({ className }: { className?: string }) => (
  <Icon className={className} d="M11 4h2v12.2l4.6-4.6L19 13l-7 7-7-7 1.4-1.4 4.6 4.6V4Z" />
);
export const GoogleIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`flex-none ${className}`}>
    <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8Z" />
    <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8Z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
  </svg>
);

// "G 4.9 ★★★★★ Google Ratings" pill, used in the hero and above the reels.
export function RatingPill({ className = "" }: { className?: string }) {
  return (
    <p className={`flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[15px] leading-none text-(--lc-paper)/86 ${className}`}>
      <GoogleIcon className="h-[18px] w-[18px]" />
      <b className="font-medium text-(--lc-paper)">{siteConfig.rating}</b>
      <span aria-hidden className="tracking-[.08em] text-[#F5B83D]">★★★★★</span>
      <span className="sr-only">out of 5 stars on</span>
      Google Ratings
    </p>
  );
}
