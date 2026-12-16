import { CheckIcon, ShieldCheckIcon } from "@/components/icons";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { hygienePoints } from "@/data/farm";
import { site } from "@/data/site";
import { format } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { isSet } from "@/lib/contact";

/**
 * Short hygiene & quality list (confirmed points only). A registration line is
 * shown only when site.legal.fssaiRegistration is set – no certificate otherwise.
 */
export async function HygieneQuality() {
  const points = hygienePoints.filter((p) => p.confirmed);
  const fssai = isSet(site.legal.fssaiRegistration) ? site.legal.fssaiRegistration : null;
  if (points.length === 0 && !fssai) return null;
  const { t } = await getI18n();
  const copy = t.farm.hygiene;
  return (
    <Section labelledBy="hygiene-title" containerClassName="max-w-4xl">
      <SectionHeading
        id="hygiene-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />
      <FadeIn className="mt-10">
        <ul className="grid gap-x-8 gap-y-4 rounded-lg border border-gold/60 bg-cream-50 p-6 shadow-softer sm:grid-cols-2 sm:p-8">
          {points.map((p) => (
            <li key={p.id} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-leaf-700">
                <CheckIcon size={16} />
              </span>
              <span className="text-body text-ink ta:text-base">{copy.items[p.id]}</span>
            </li>
          ))}
        </ul>
        {fssai && (
          <p className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-gold-700">
            <ShieldCheckIcon size={20} className="text-leaf-700" />
            {format(copy.registration, { number: fssai })}
          </p>
        )}
      </FadeIn>
    </Section>
  );
}
