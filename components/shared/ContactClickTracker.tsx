"use client";

import { useEffect } from "react";
import { trackCallButtonClick, trackWhatsAppButtonClick } from "@/lib/openai-pixel";

// One listener for every WhatsApp and phone link on the public site (hero,
// service and treatment cards, team, FAQ, contact, footer, …), so new
// buttons are counted without wiring each one.
export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackWhatsAppButtonClick();
      else if (/^tel:/i.test(href)) trackCallButtonClick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
