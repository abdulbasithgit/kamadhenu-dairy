import { ShieldCheckIcon } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/home";
import { site } from "@/data/site";
import { format } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { isSet } from "@/lib/contact";

/** Certificates the farm holds (confirmed ones only). Hidden when there are none. */
export async function Certifications() {
  const held = certifications.filter(
    (c) => c.confirmed && (c.id !== "fssai" || isSet(site.legal.fssaiRegistration)),
  );
  if (held.length === 0) return null;
  const { t } = await getI18n();
  return (
    <Section tone="sage" labelledBy="cert-title" className="py-14 sm:py-16 lg:py-16">
      <SectionHeading id="cert-title" eyebrow={t.certs.eyebrow} title={t.certs.title} />
      <ul className="mt-10 flex flex-wrap justify-center gap-4">
        {held.map(({ id }) => (
          <li
            key={id}
            className="flex w-full max-w-72 flex-col items-center rounded-lg border border-gold/60 bg-cream-50 p-5 text-center shadow-softer"
          >
            <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-leaf-700">
              <ShieldCheckIcon size={28} />
            </span>
            <span className="font-display text-lg font-semibold text-navy ta:font-tamil ta:text-base">
              {t.certs.items[id]}
            </span>
            {id === "fssai" && (
              <span className="mt-1 text-sm text-gold-700">
                {format(t.certs.registrationNo, { number: site.legal.fssaiRegistration })}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
