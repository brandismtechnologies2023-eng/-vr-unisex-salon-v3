"use client";

import { useEffect } from "react";
import { trackWhatsAppButtonClick } from "@/lib/openai-pixel";

// One listener for every WhatsApp link on the public site (hero, service and
// treatment cards, team, FAQ, …), so new WhatsApp buttons are counted without
// wiring each one.
export default function WhatsAppClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackWhatsAppButtonClick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
