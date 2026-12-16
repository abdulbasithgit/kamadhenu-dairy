import { WhatsAppIcon } from "@/components/icons";
import { iconMap } from "@/components/icons/iconMap";
import { FadeIn } from "@/components/motion/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/home";
import { site } from "@/data/site";
import { format } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { whatsappHref } from "@/lib/contact";

/** Home delivery, events, shops and subscriptions – each with a WhatsApp enquiry link. */
export async function Services() {
  const { locale, t } = await getI18n();
  const copy = t.services;
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />
      <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon];
          const text = copy.items[service.id];
          return (
            <li key={service.id}>
              <FadeIn delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-lg border border-gold/60 bg-cream-50 p-6 shadow-softer sm:flex-row sm:gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-gold-300 rich:bg-forest-800">
                    <Icon size={28} />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <h3 className="text-card ta:text-lg">{text.title}</h3>
                    <p className="mt-2 mb-4 flex-1 text-body text-ink-muted ta:text-base">
                      {format(text.text, { area: site.serviceArea[locale] })}
                    </p>
                    <a
                      href={whatsappHref(
                        format(t.whatsapp.service, { service: text.title }),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={format(copy.askLabel, { service: text.title })}
                      className="inline-flex items-center gap-2 border-b border-gold py-1 font-semibold text-navy hover:text-gold-700"
                    >
                      <WhatsAppIcon size={18} />
                      {copy.ask}
                    </a>
                  </div>
                </div>
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
