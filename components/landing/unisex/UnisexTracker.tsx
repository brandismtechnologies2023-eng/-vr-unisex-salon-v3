"use client";

import { useEffect } from "react";
import { unisexConfig } from "@/lib/landing/unisex";

const EVENT_FOR: Record<string, string> = {
  whatsapp: "whatsapp_click",
  phone: "phone_click",
  reel: "video_click",
  scroll: "couple_teaser_click",
};

// dataLayer events from the design's tracking plan; every event carries the
// page variant. WhatsApp and phone clicks are contact intents.
export default function UnisexTracker() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ page_variant: unisexConfig.variant });

    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      const type = el.getAttribute("data-track") ?? "";
      const payload: Record<string, string> = { event: EVENT_FOR[type] ?? "cta_click", page_variant: unisexConfig.variant, cta_type: type };
      const placement = el.getAttribute("data-placement");
      const pkg = el.getAttribute("data-package");
      if (placement) payload.cta_placement = placement;
      if (pkg) payload.package = pkg;
      w.dataLayer!.push(payload);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
