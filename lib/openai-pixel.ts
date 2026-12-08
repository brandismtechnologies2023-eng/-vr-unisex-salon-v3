// Event calls for the OpenAI Pixel. The setup script in app/layout.tsx puts
// a queueing `oaiq` on window before the SDK loads, so calls made early are
// kept; if the script is blocked (e.g. by an ad blocker) they are skipped.

export const OPENAI_PIXEL_ID = "NAPxKbKzoH6APwXQ73PoTx";

type Oaiq = (...args: unknown[]) => void;

function oaiq(...args: unknown[]) {
  const fn = (window as unknown as { oaiq?: Oaiq }).oaiq;
  if (typeof fn === "function") fn(...args);
}

export function trackLeadCreated() {
  oaiq("measure", "lead_created", { type: "customer_action" });
}

export function trackAppointmentScheduled() {
  oaiq("measure", "appointment_scheduled", { type: "customer_action" });
}

export function trackWhatsAppButtonClick() {
  oaiq("measure", "custom", { type: "custom" }, { custom_event_name: "whatsappbuttonclick" });
}

// Call clicks are measured twice, as OpenAI's setup asks: by the pixel in
// the browser, and server-side through /api/track/call, which forwards the
// event to the Conversions API with the secret key kept on the server.
export function trackCallButtonClick() {
  oaiq("measure", "custom", { type: "custom" }, { custom_event_name: "callbutton" });
  const body = JSON.stringify({ url: window.location.href });
  // sendBeacon survives the phone app opening; fall back to a keepalive fetch.
  if (!navigator.sendBeacon?.("/api/track/call", body)) {
    fetch("/api/track/call", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}
