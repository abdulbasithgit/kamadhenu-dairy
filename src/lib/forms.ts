/**
 * Shared form helpers for every enquiry form (farm visit now; subscribe and
 * contact later). Forms send through WhatsApp; the Google Sheet "order sheet"
 * hook is ready but switched off until the endpoint exists.
 */
import { site } from "@/data/site";
import { formatWhatsappMessage, isSet, whatsappHref } from "./contact";

/**
 * Turn on once the Google Apps Script endpoint is live and set as the
 * NEXT_PUBLIC_ORDER_SHEET_URL variable (see README). Until then nothing is
 * sent anywhere except WhatsApp.
 */
export const ORDER_SHEET_ENABLED = false;

export type FormKind = "farm-visit" | "subscribe" | "contact";

/** Future hook: posts the form to the order sheet. Returns "skipped" while disabled. */
export async function sendToOrderSheet(
  kind: FormKind,
  data: Record<string, string | number>,
): Promise<"sent" | "skipped" | "failed"> {
  if (!ORDER_SHEET_ENABLED || !isSet(site.orderSheetEndpoint)) return "skipped";
  try {
    // Apps Script web apps don't send CORS headers – a "no-cors" text POST still arrives
    await fetch(site.orderSheetEndpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), ...data }),
    });
    return "sent";
  } catch {
    return "failed";
  }
}

/**
 * Sends a form: fires the (disabled) order-sheet hook in the background and
 * opens WhatsApp with a neat summary. Call it directly from the submit
 * handler (not after an await) so the browser doesn't block the new tab.
 * Returns the WhatsApp link, e.g. to show an "Open WhatsApp again" link.
 */
export function submitEnquiry({
  kind,
  title,
  fields,
  data,
}: {
  kind: FormKind;
  /** First line of the WhatsApp message */
  title: string;
  /** Translated label → value, shown in the WhatsApp message */
  fields: Record<string, string | number | undefined>;
  /** Raw values for the order sheet */
  data: Record<string, string | number>;
}): string {
  void sendToOrderSheet(kind, data);
  const href = whatsappHref(formatWhatsappMessage(title, fields));
  const win = window.open(href, "_blank");
  if (win) win.opener = null;
  else window.location.href = href; // pop-up blocked – open in this tab
  return href;
}

/* ---------- validation ---------- */

/** "+91 98765 43210" / "098765 43210" / "9876543210" → "9876543210", or null if invalid */
export function normalizeIndianMobile(value: string): string | null {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** Local calendar date as "YYYY-MM-DD" (what <input type="date"> uses) */
export function isoDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

/** Tomorrow's local date as "YYYY-MM-DD" */
export function tomorrowIso(now = new Date()): string {
  const t = new Date(now);
  t.setDate(t.getDate() + 1);
  return isoDate(t);
}

/** True for a real date strictly after today (local time) */
export function isFutureDate(value: string, now = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00`);
  return !Number.isNaN(parsed.getTime()) && value > isoDate(now);
}
