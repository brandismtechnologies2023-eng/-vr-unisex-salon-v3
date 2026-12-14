import { landingConfig } from "@/lib/landing/ladies-hair";

// dataLayer events for the ladies' hair landing page. Every event carries the
// page variant and salon id, as in the design's tracking plan, so GTM can
// report this page separately.
export function trackLanding(event: string, params: Record<string, string | null | undefined> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  const payload: Record<string, string> = {
    event,
    page_variant: landingConfig.variant,
    salon_id: landingConfig.salonId,
  };
  for (const [key, value] of Object.entries(params)) if (value) payload[key] = value;
  w.dataLayer.push(payload);
}

// Set on the booking request before going to the thank-you page, which
// counts the lead once.
export const PENDING_LEAD_KEY = "vr_lead_pending";

// Ad attribution read from the current URL and sent with the booking request.
export const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "ttclid",
];
