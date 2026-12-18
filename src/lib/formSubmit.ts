/**
 * Shared send helper for the site's Jotform-backed lead forms.
 *
 * Jotform's submit endpoint sends no CORS headers, so the POST has to go out
 * with mode: "no-cors" and the response is opaque: we can't read whether
 * Jotform accepted it. What the browser *does* tell us is when the request
 * never left — an ad-blocker or privacy extension blocked submit.jotform.com,
 * the visitor is offline, or the connection dropped. fetch() rejects in those
 * cases, and we treat a request that hangs past the timeout the same way.
 *
 * Returning false lets each form show an honest "didn't go through" panel
 * (with retry, an email fallback, and the phone number) instead of a
 * confirmation for a lead that never arrived.
 */

export const SALES_EMAIL = "info@californiafastener.com";
export const SALES_PHONE_DISPLAY = "707.741.3277";
export const SALES_PHONE_HREF = "tel:+18885817077";

const DEFAULT_TIMEOUT_MS = 20_000;

export async function sendToJotform(
  url: string,
  body: FormData,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    await fetch(url, { method: "POST", body, mode: "no-cors", signal: controller.signal });
    return true;
  } catch (err) {
    console.error("Form submission to Jotform did not go through:", err);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * mailto: link that pre-fills an email to the sales inbox with what the
 * visitor typed, so the "Email it to us instead" fallback needs one tap.
 * Long bodies are trimmed: some mail apps refuse very long mailto URLs.
 */
export function buildFallbackMailto(
  subject: string,
  fields: Array<[label: string, value: string | undefined]>,
  note?: string,
): string {
  const lines = fields
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}: ${v!.trim()}`);
  if (note) lines.push("", note);
  let body = lines.join("\n");
  const MAX_BODY = 1800;
  if (body.length > MAX_BODY) body = body.slice(0, MAX_BODY) + "\n…(trimmed)";
  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
