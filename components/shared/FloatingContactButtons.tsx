import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

// Always-visible WhatsApp and call shortcuts, bottom-right on every public
// page. Clicks are counted by ContactClickTracker like any other WhatsApp or
// phone link.
const buttonBase =
  "group relative flex h-12 w-12 items-center justify-center rounded-full shadow-lg shadow-black/25 ring-4 ring-white/70 transition-transform duration-200 hover:scale-110 focus-visible:scale-110 focus-visible:outline-none sm:h-14 sm:w-14";

// Desktop-only label that slides out to the left on hover/focus.
function Tooltip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
      {children}
    </span>
  );
}

export default function FloatingContactButtons() {
  const phone = `+${siteConfig.whatsappNumber}`;

  return (
    <div className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      {/* Brand pink like the "Book Appointment" buttons, so it stays visible
          on the dark hero and footer as well as on light sections. */}
      <a href={telLink(phone)} aria-label={`Call ${siteConfig.name}`} className={`${buttonBase} bg-primary text-secondary`}>
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
        <Tooltip>Call us</Tooltip>
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
        className={`${buttonBase} bg-[#25D366] text-white`}
      >
        {/* Soft pulse to draw the eye; off for reduced-motion users. */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s] motion-reduce:hidden" />
        <WhatsAppIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
        <Tooltip>Chat on WhatsApp</Tooltip>
      </a>
    </div>
  );
}
