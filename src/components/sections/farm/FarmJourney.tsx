import { iconMap } from "@/components/icons/iconMap";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journeySteps } from "@/data/farm";
import { site } from "@/data/site";
import { format, formatTimeRange } from "@/i18n/format";
import { getI18n } from "@/i18n/server";

/**
 * Milking → cooling → bottling → delivery. The delivery step shows the
 * delivery window from site.hours.delivery once it is set; until then it
 * uses the general "early morning" wording.
 */
export async function FarmJourney() {
  const { locale, t } = await getI18n();
  const copy = t.farm.journey;
  const deliveryTime = formatTimeRange(
    locale,
    site.hours.delivery.from,
    site.hours.delivery.to,
  );
  return (
    <Section tone="sage" labelledBy="journey-title">
      <SectionHeading
        id="journey-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />
      <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
        {/* connecting line: vertical on mobile, horizontal from md */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-7 w-px bg-gold/60 md:top-7 md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-px md:w-auto"
        />
        {journeySteps.map((step, i) => {
          const Icon = iconMap[step.icon];
          const text = copy.steps[step.id];
          const detail =
            step.id === "delivery" && deliveryTime
              ? format(copy.deliveryWindow, { time: deliveryTime })
              : text.text;
          return (
            <li key={step.id} className="relative">
              <FadeIn
                delay={i * 0.1}
                className="flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
              >
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy shadow-softer">
                  <Icon size={26} />
                  <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs font-bold text-white rich:bg-forest-800">
                    {i + 1}
                  </span>
                </span>
                <div className="md:mt-5">
                  <h3 className="text-card ta:text-lg">{text.title}</h3>
                  <p className="mt-2 text-body text-ink-muted ta:text-base">{detail}</p>
                </div>
              </FadeIn>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
