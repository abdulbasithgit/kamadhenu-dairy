/**
 * Our Farm page STRUCTURE (ids, icons, images, flags).
 * All wording lives in src/i18n/messages/{en,ta}.json under "farm"
 * (gallery captions under "gallery.items"), using the same ids.
 *
 * CLAIMS: every care / hygiene point has `confirmed`. Points the client hasn't
 * confirmed yet are `confirmed: false` and are NOT shown on the site.
 * Their wording is still in the JSON files (and docs/tamil-review.csv) so the
 * client can check it – flip to `true` once they confirm it is accurate.
 */
import type { IconName } from "@/components/icons/iconMap";
import type { Dictionary } from "@/i18n/dictionary";
import type { GalleryItem } from "./home";

type Image = { src: string; position?: string };
type Farm = Dictionary["farm"];

/** Page hero photo (portrait 4:5). TODO: e.g. { src: "/images/farm-hero.jpg" } */
export const farmHeroImage: Image | undefined = undefined;

export interface Claim<Id> {
  id: Id;
  icon: IconName;
  /** false = hidden until the client confirms it (TODO) */
  confirmed: boolean;
}

/** "How we care for our cows" cards */
export const careItems: Claim<keyof Farm["care"]["items"]>[] = [
  // Matches what the home page already says ("green fodder", "clean water")
  { id: "feed", icon: "leaf", confirmed: true },
  // TODO: confirm the cows graze in open fields daily
  { id: "grazing", icon: "sunrise", confirmed: false },
  // Matches the home page ("clean sheds")
  { id: "shelter", icon: "shed", confirmed: true },
  // TODO: confirm regular vet visits / health checks
  { id: "vetCare", icon: "stethoscope", confirmed: false },
];

/** "From farm to your door" steps (delivery timing comes from site.hours.delivery) */
export const journeySteps: { id: keyof Farm["journey"]["steps"]; icon: IconName }[] = [
  { id: "milking", icon: "pail" },
  { id: "cooling", icon: "snowflake" },
  { id: "bottling", icon: "bottle" },
  { id: "delivery", icon: "sunrise" },
];

/** "Hygiene and quality" list */
export const hygienePoints: Omit<Claim<keyof Farm["hygiene"]["items"]>, "icon">[] = [
  // These four repeat what the home page already promises
  { id: "nothingAdded", confirmed: true },
  { id: "chilled", confirmed: true },
  { id: "glass", confirmed: true },
  { id: "handling", confirmed: true },
  // From the client's text ("quality-tested every day before delivery")
  { id: "tested", confirmed: true },
  // TODO: confirm each of these before setting true
  { id: "sterilised", confirmed: false },
  { id: "staffHealth", confirmed: false },
];

/** Farm page gallery (captions in gallery.items). Leave `src` empty for a placeholder. */
export const farmGallery: GalleryItem[] = [
  { id: "grazing", shape: "tall" },
  { id: "shed", shape: "wide" },
  { id: "feeding", shape: "square" },
  { id: "calf", shape: "square" },
  { id: "milking", shape: "tall" },
  { id: "cooling", shape: "wide" },
  { id: "bottling", shape: "square" },
  { id: "team", shape: "tall" },
];

/** Farm visit form limits */
export const visitForm = {
  maxPeople: 20,
  maxMessageLength: 500,
};
