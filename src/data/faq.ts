/**
 * FAQ page ORDER. Questions and answers live in
 * src/i18n/messages/{en,ta}.json → faq.items.<id>.
 * Answers may use {area} (site.serviceArea) and {time} (site.hours.delivery).
 */
import type { Dictionary } from "@/i18n/dictionary";

export type FaqId = keyof Dictionary["faq"]["items"];

export const faqItems: FaqId[] = [
  "different",
  "order",
  "areas",
  "time",
  "quantity",
  "pause",
  "bottles",
  "bulk",
  "visit",
];
