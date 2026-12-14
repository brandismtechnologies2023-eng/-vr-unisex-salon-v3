"use client";

import { useEffect } from "react";
import { PENDING_LEAD_KEY, trackLanding } from "@/lib/landing/track";

// Counts a completed booking request once: the booking sheet leaves a marker
// in sessionStorage, and this removes it after sending the event, so a
// reload or a direct visit to the thank-you page doesn't count again.
export default function ThankYouTracker() {
  useEffect(() => {
    let pending: { service?: string } | null = null;
    try {
      pending = JSON.parse(sessionStorage.getItem(PENDING_LEAD_KEY) ?? "null");
    } catch {
      pending = null;
    }
    if (!pending) return;
    trackLanding("appointment_request_submitted", { form_id: "booking_sheet", service: pending.service });
    try {
      sessionStorage.removeItem(PENDING_LEAD_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return null;
}
