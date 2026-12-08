import { sendCustomConversion } from "@/lib/openai-conversions";
import { siteUrl } from "@/lib/seo";

// Receives the call-button beacon from our own pages and forwards it to the
// OpenAI Conversions API as the "callbutton" event.
export async function POST(req: Request) {
  const siteHost = new URL(siteUrl).host;

  // Only our own pages should send this.
  const origin = req.headers.get("origin");
  if (origin) {
    const host = new URL(origin).host;
    if (host !== siteHost && !host.startsWith("localhost")) {
      return new Response(null, { status: 403 });
    }
  }

  // The page the click happened on, without its query string; anything that
  // isn't one of our pages falls back to the homepage.
  let sourceUrl = siteUrl;
  try {
    const { url } = JSON.parse(await req.text()) as { url?: unknown };
    if (typeof url === "string") {
      const page = new URL(url);
      if (page.host === siteHost) sourceUrl = `${page.origin}${page.pathname}`;
    }
  } catch {
    /* keep the homepage */
  }

  const result = await sendCustomConversion({
    customEventName: "callbutton",
    sourceUrl,
    validateOnly: process.env.OPENAI_CONVERSIONS_VALIDATE_ONLY === "true",
  });
  if (!result.sent && result.reason !== "missing-key") {
    console.warn("OpenAI callbutton conversion failed:", result.status ?? "", result.detail ?? "");
  }
  return new Response(null, { status: 204 });
}
