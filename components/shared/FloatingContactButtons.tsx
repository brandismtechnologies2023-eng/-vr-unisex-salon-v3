"use client";

import { useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

// Always-visible WhatsApp and call shortcuts, bottom-right on every public
// page. 36px, with a solid white
// border that looks the same on light and dark sections. When the footer's
// bottom line (copyright, privacy, designer credit) scrolls into view, the
// buttons move up with it so they never cover it.
const buttonBase =
  "group relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow-lg shadow-black/25 transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:outline-none";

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
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = document.getElementById("footer-bottom");
    const box = ref.current;
    if (!bar || !box) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const lift = Math.max(0, window.innerHeight - bar.getBoundingClientRect().top);
      box.style.transform = lift ? `translateY(-${Math.round(lift)}px)` : "";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-4 sm:right-6 sm:bottom-6">
      {/* Brand pink like the "Book Appointment" buttons, so it stays visible
          on the dark hero and footer as well as on light sections. */}
      <a href={telLink(phone)} aria-label={`Call ${siteConfig.name}`} className={`${buttonBase} bg-primary text-secondary`}>
        <Phone className="h-4 w-4" />
        <Tooltip>Call us</Tooltip>
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
        className={`${buttonBase} bg-[#25D366] text-white`}
      >
        <WhatsAppIcon className="h-5 w-5" />
        <Tooltip>Chat on WhatsApp</Tooltip>
      </a>
    </div>
  );
}
