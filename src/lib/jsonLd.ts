import type { DayCode } from "@/data/site";
import { site } from "@/data/site";
import { localizedHref, type Locale } from "@/i18n/config";
import { isSet } from "./contact";
import { absoluteUrl } from "./seo";

type Json =
  string | number | boolean | Json[] | { [key: string]: Json | undefined } | undefined;

const schemaDay: Record<DayCode, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

/** Drops empty strings, empty arrays, empty objects and undefined – recursively */
function compact(value: Json): Json {
  if (Array.isArray(value)) {
    const list = value.map(compact).filter((v) => v !== undefined);
    return list.length ? list : undefined;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value)
      .map(([k, v]) => [k, compact(v)] as const)
      .filter(([, v]) => v !== undefined);
    // an object holding only "@type" carries no information
    if (entries.length === 0 || entries.every(([k]) => k === "@type")) return undefined;
    return Object.fromEntries(entries);
  }
  if (typeof value === "string") return isSet(value) ? value.trim() : undefined;
  return value;
}

/**
 * schema.org LocalBusiness built ONLY from src/data/site.ts.
 * Empty / TODO fields are left out, so nothing unconfirmed is published.
 */
export function localBusinessJsonLd(locale: Locale, description: string) {
  const { address, contact, hours } = site;
  const locality = [address.line2, address.district].filter(isSet).join(", ");
  return compact({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    url: absoluteUrl(localizedHref(locale, "/")),
    logo: absoluteUrl("/images/logo.png"),
    image: absoluteUrl("/images/logo.png"),
    description,
    telephone: contact.phone,
    email: contact.email,
    foundingDate: site.foundedYear ? String(site.foundedYear) : undefined,
    // Street address only once the real one is in site.ts
    address: isSet(address.line1)
      ? {
          "@type": "PostalAddress",
          streetAddress: address.line1,
          addressLocality: locality,
          addressRegion: address.state,
          postalCode: address.postalCode,
          addressCountry: address.country,
        }
      : undefined,
    hasMap: site.maps.url,
    openingHoursSpecification: hours.business.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => schemaDay[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    // Listed only once the delivery areas are confirmed
    areaServed: site.deliveryAreasConfirmed
      ? site.deliveryAreas.map((a) => ({ "@type": "Place", name: a.name.en }))
      : undefined,
    sameAs: Object.values(site.social),
  });
}

/** schema.org FAQPage – the same questions and answers the page shows */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
