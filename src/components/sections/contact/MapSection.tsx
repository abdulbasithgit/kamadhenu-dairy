import { MapPinIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getI18n } from "@/i18n/server";
import { directionsHref, mapEmbedSrc } from "@/lib/contact";

/**
 * Google Maps embed (site.maps.embedUrl, lazy-loaded) + "Get directions".
 * Hidden completely until a map embed or a directions link is available.
 */
export async function MapSection() {
  const embed = mapEmbedSrc();
  const directions = directionsHref();
  if (!embed && !directions) return null;
  const { t } = await getI18n();
  const copy = t.contact.map;
  return (
    <Section tone="tile" labelledBy="map-title">
      <SectionHeading id="map-title" eyebrow={copy.eyebrow} title={copy.title} />
      {embed && (
        <div className="mt-10 overflow-hidden rounded-lg border border-gold p-1.5 shadow-soft">
          <iframe
            src={embed}
            title={copy.frameTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block aspect-[4/3] w-full rounded-md border-0 bg-cream-200 sm:aspect-[16/9]"
          />
        </div>
      )}
      {directions && (
        <div className="mt-8 text-center">
          <ButtonLink href={directions} external size="lg" wrap>
            <MapPinIcon size={20} />
            {copy.directions}
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
