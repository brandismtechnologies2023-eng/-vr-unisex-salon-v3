// Event calls for the OpenAI Pixel. The setup script in app/layout.tsx puts
// a queueing `oaiq` on window before the SDK loads, so calls made early are
// kept; if the script is blocked (e.g. by an ad blocker) they are skipped.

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
