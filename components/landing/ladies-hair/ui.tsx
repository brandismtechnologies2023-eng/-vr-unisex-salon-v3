import type { ReactNode, SVGProps } from "react";

// Shared building blocks for the ladies' hair landing page. Colours and fonts
// are CSS variables set on the page wrapper (see the route's layout), so the
// page keeps its own look without touching the rest of the site.

// Page gutter and max width: 16px, 32px from 768px, 48px from 1100px.
export function Wrap({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto max-w-[1180px] px-4 md:px-8 wide:px-12 ${className}`}>{children}</div>;
}

type ButtonVariant = "wa" | "ghost" | "ghostDark" | "rose" | "navy";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border px-[18px] text-[15px] leading-none font-medium tracking-[.02em] no-underline transition-colors duration-150 cursor-pointer";

// Filled buttons get a transparent border (same size as the outline ones);
// outline buttons draw theirs in the text colour.
const buttonVariants: Record<ButtonVariant, string> = {
  wa: "border-transparent bg-(--lh-wa) font-semibold text-(--lh-wa-ink) hover:bg-[#1fc05b]",
  // Outline button on a light background.
  ghost: "border-current bg-transparent hover:border-(--lh-navy) hover:bg-(--lh-navy) hover:text-(--lh-paper)",
  // Outline button on the navy background.
  ghostDark: "border-current bg-transparent hover:border-(--lh-paper) hover:bg-(--lh-paper) hover:text-(--lh-navy)",
  rose: "border-transparent bg-(--lh-rose) text-(--lh-navy) hover:bg-[#f6d3c5]",
  navy: "border-transparent bg-(--lh-navy) text-(--lh-paper) hover:bg-[#1a1c28]",
};

export const btn = (variant: ButtonVariant, extra = "") => `${buttonBase} ${buttonVariants[variant]} ${extra}`;

// Section heading row: serif title with a small hint on the right.
export function SectionHead({ title, hint, hintClassName = "", id }: { title: string; hint?: string; hintClassName?: string; id: string }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3 wide:mb-[22px]">
      <h2 id={id} className="text-[clamp(28px,7.4vw,44px)]">
        {title}
      </h2>
      {hint && <p className={`text-[12.5px] ${hintClassName}`}>{hint}</p>}
    </div>
  );
}

// Icons from the design (filled, 24px box).
function Icon({ children, className = "h-[18px] w-[18px]", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`flex-none ${className}`} {...props}>
      {children}
    </svg>
  );
}

export const WaIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </Icon>
);

export const PhoneIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
  </Icon>
);

export const CalIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2Zm12 8H5v9h14v-9ZM5 6v2h14V6H5Z" />
  </Icon>
);

export const PlayIcon = ({ className }: { className?: string }) => (
  <Icon className={className}>
    <path d="M7 4.5v15l12-7.5-12-7.5Z" />
  </Icon>
);
