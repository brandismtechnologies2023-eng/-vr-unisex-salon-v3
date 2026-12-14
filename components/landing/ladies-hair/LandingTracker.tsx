"use client";

import { useEffect } from "react";
import { landingConfig } from "@/lib/landing/ladies-hair";
import { trackLanding } from "@/lib/landing/track";

const EVENT_FOR: Record<string, string> = {
  whatsapp: "whatsapp_click",
  phone: "phone_click",
  book: "booking_cta_click",
  reel: "reel_click",
};

// One listener for every CTA marked data-track. WhatsApp and phone clicks are
// contact intents, not completed enquiries.
export default function LandingTracker() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ page_variant: landingConfig.variant, salon_id: landingConfig.salonId });

    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      const type = el.getAttribute("data-track") ?? "";
      const params = {
        cta_type: type,
        cta_placement: el.getAttribute("data-placement"),
        service: el.getAttribute("data-service"),
        package: el.getAttribute("data-package"),
      };
      trackLanding(EVENT_FOR[type] ?? "cta_click", params);
      if (params.service) trackLanding("service_enquiry", params);
      if (params.package) trackLanding("package_enquiry", params);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
