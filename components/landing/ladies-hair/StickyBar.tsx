import { telHref, waLink } from "@/lib/landing/ladies-hair";
import { CalIcon, PhoneIcon, WaIcon } from "./ui";

// Quick-contact bar fixed to the bottom of the screen below 1100px. Hidden
// while the booking sheet is open (the page root gets "is-booking").
export default function StickyBar({
  placement = "sticky_bar",
  message,
  withBook = true,
}: {
  placement?: string;
  message?: string;
  withBook?: boolean;
}) {
  const link = "flex min-h-12 items-center justify-center gap-[7px] rounded-[3px] text-[14.5px] leading-none font-medium no-underline";
  return (
    <nav
      aria-label="Quick contact"
      className={`fixed inset-x-0 bottom-0 z-50 grid gap-1.5 border-t border-(--lh-line) bg-[rgba(251,248,244,.97)] p-2 pb-[calc(8px+env(safe-area-inset-bottom))] wide:hidden [.is-booking_&]:invisible ${
        withBook ? "grid-cols-[1.7fr_1fr_1fr]" : "grid-cols-[1.4fr_1fr]"
      }`}
    >
      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener"
        data-track="whatsapp"
        data-placement={placement}
        className={`${link} bg-(--lh-wa) font-semibold text-(--lh-wa-ink)`}
      >
        <WaIcon />
        WhatsApp
      </a>
      <a href={telHref} data-track="phone" data-placement={placement} className={`${link} border border-(--lh-navy) text-(--lh-navy)`}>
        <PhoneIcon />
        Call
      </a>
      {withBook && (
        <a href="#book" data-book="" data-track="book" data-placement={placement} className={`${link} bg-(--lh-navy) text-(--lh-paper)`}>
          <CalIcon />
          Book
        </a>
      )}
    </nav>
  );
}
