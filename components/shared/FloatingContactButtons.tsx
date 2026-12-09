import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

// Always-visible WhatsApp and call shortcuts, bottom-right on every public
// page. Clicks are counted by ContactClickTracker like any other WhatsApp or
// phone link. Same 44px size as the scroll-to-top button, with a solid white
// border that looks the same on light and dark sections.
const buttonBase =
  "group relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-white shadow-lg shadow-black/25 transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:outline-none";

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
    <div className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-4 sm:right-6 sm:bottom-6">
      {/* Brand pink like the "Book Appointment" buttons, so it stays visible
          on the dark hero and footer as well as on light sections. */}
      <a href={telLink(phone)} aria-label={`Call ${siteConfig.name}`} className={`${buttonBase} bg-primary text-secondary`}>
        <Phone className="h-5 w-5" />
        <Tooltip>Call us</Tooltip>
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
        className={`${buttonBase} bg-[#25D366] text-white`}
      >
        <WhatsAppIcon className="h-6 w-6" />
        <Tooltip>Chat on WhatsApp</Tooltip>
      </a>
    </div>
  );
}
