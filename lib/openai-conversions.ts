import { OPENAI_PIXEL_ID } from "@/lib/openai-pixel";

// Server-side events for OpenAI's Conversions API. The key is a secret: it
// lives only in OPENAI_CONVERSIONS_API_KEY (Vercel env / .env.local), never
// in the code, which is in a public repository.
const ENDPOINT = `https://bzr.openai.com/v1/events?pid=${OPENAI_PIXEL_ID}`;

export type ConversionResult =
  | { sent: true }
  | { sent: false; reason: "missing-key" | "request-failed"; status?: number; detail?: string };

export async function sendCustomConversion({
  customEventName,
  sourceUrl,
  validateOnly = false,
}: {
  customEventName: string;
  sourceUrl: string;
  // true asks OpenAI to check the request without recording an event.
  validateOnly?: boolean;
}): Promise<ConversionResult> {
  const apiKey = process.env.OPENAI_CONVERSIONS_API_KEY;
  if (!apiKey) return { sent: false, reason: "missing-key" };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        validate_only: validateOnly,
        events: [
          {
            id: crypto.randomUUID(),
            type: "custom",
            custom_event_name: customEventName,
            timestamp_ms: Date.now(),
            source_url: sourceUrl,
            action_source: "web",
            data: { type: "custom" },
          },
        ],
      }),
      cache: "no-store",
    });
    if (res.ok) return { sent: true };
    return { sent: false, reason: "request-failed", status: res.status, detail: (await res.text()).slice(0, 300) };
  } catch (error) {
    return { sent: false, reason: "request-failed", detail: String(error).slice(0, 300) };
  }
}
