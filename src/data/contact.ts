/**
 * Contact page STRUCTURE. Contact details themselves (phone, WhatsApp, email,
 * address, hours, map) come from src/data/site.ts; wording from the JSON files.
 */
import type { Dictionary } from "@/i18n/dictionary";

/** Subjects offered in the contact form, in this order (labels: contact.form.subjects) */
export const contactSubjects: (keyof Dictionary["contact"]["form"]["subjects"])[] = [
  "order",
  "subscription",
  "visit",
  "other",
];

export const contactForm = {
  minMessageLength: 5,
  maxMessageLength: 1000,
};
