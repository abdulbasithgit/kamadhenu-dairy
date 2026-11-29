import { iconMap } from "@/components/icons/iconMap";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { careItems } from "@/data/farm";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";

/**
 * "How we care for our cows" icon cards. Only confirmed claims are shown
 * (src/data/farm.ts → careItems[].confirmed); the section is hidden if none are.
 */
export async function FarmCare() {
  const items = careItems.filter((item) => item.confirmed);
  if (items.length === 0) return null;
  const { t } = await getI18n();
  const copy = t.farm.care;
  return (
    <Section labelledBy="care-title">
      <SectionHeading
        id="care-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />
      <ul
        className={cn(
          "mx-auto mt-10 grid gap-6 sm:grid-cols-2",
          items.length >= 4
            ? "lg:grid-cols-4"
            : items.length === 3
              ? "lg:grid-cols-3"
              : "max-w-4xl",
        )}
      >
        {items.map((item, i) => {
          const Icon = iconMap[item.icon];
          const text = copy.items[item.id];
          return (
            <li key={item.id}>
              <FadeIn delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col items-center rounded-lg border border-gold/60 bg-cream-50 px-6 py-8 text-center shadow-softer">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold-300 rich:bg-forest-800">
                    <Icon size={28} />
                  </span>
                  <h3 className="text-card ta:text-lg">{text.title}</h3>
                  <span aria-hidden="true" className="my-3 h-px w-10 bg-leaf" />
                  <p className="text-body text-ink-muted ta:text-base">{text.text}</p>
                </div>
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
