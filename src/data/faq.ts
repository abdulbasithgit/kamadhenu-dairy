/**
 * FAQ page ORDER. Questions and answers live in
 * src/i18n/messages/{en,ta}.json → faq.items.<id>.
 * Answers may use {from} and {to} (site.hours.delivery).
 */
import type { Dictionary } from "@/i18n/dictionary";

export type FaqId = keyof Dictionary["faq"]["items"];

export const faqItems: FaqId[] = ["different", "time", "pause", "visit"];
