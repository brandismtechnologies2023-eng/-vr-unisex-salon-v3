// The 11-character video id from a bare id or any common YouTube link
// (watch?v=, youtu.be/, /shorts/, /embed/, /live/); null when none is found.
export function youTubeId(input?: string | null): string | null {
  const value = input?.trim();
  if (!value) return null;
  const isId = (s: string | null | undefined): s is string => !!s && /^[\w-]{11}$/.test(s);
  if (isId(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1, 12);
      return isId(id) ? id : null;
    }
    if (!host.endsWith("youtube.com") && !host.endsWith("youtube-nocookie.com")) return null;
    const fromQuery = url.searchParams.get("v");
    if (isId(fromQuery)) return fromQuery;
    const fromPath = url.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1];
    return isId(fromPath) ? fromPath : null;
  } catch {
    return null;
  }
}
