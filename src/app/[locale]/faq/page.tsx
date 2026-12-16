import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ChevronDownIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { faqItems } from "@/data/faq";
import { site } from "@/data/site";
import { isLocale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { whatsappHref } from "@/lib/contact";
import { faqJsonLd } from "@/lib/jsonLd";
import { pageMetadata, pageTitle } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale).faq;
  return pageMetadata({
    locale,
    path: "/faq",
    title: pageTitle(meta.title),
    description: meta.description,
  });
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const copy = t.faq;
  const { from, to } = site.hours.delivery;
  // "05:30" → "5:30" (the answer itself says it is the morning)
  const clock = (hhmm: string) => hhmm.replace(/^0/, "");
  const items = faqItems
    // The delivery-time question is hidden until site.ts has the times
    .filter((id) => (from && to) || !copy.items[id].answer.includes("{from}"))
    .map((id) => ({
      id,
      question: copy.items[id].question,
      answer: format(copy.items[id].answer, { from: clock(from), to: clock(to) }),
    }));

  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section containerClassName="max-w-3xl">
        {/* Native <details>: works with the keyboard and without JavaScript */}
        <div className="space-y-4">
          {items.map((item, i) => (
            <details
              key={item.id}
              open={i === 0}
              className="group rounded-lg border border-gold/60 bg-cream-50 shadow-softer"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 focus-visible:-outline-offset-2 [&::-webkit-details-marker]:hidden">
                <h2 className="font-sans text-product ta:text-lg">{item.question}</h2>
                <ChevronDownIcon
                  size={20}
                  className="shrink-0 text-gold-700 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="px-5 pt-1 pb-5 text-body text-ink-muted ta:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>
      <Section tone="sage" labelledBy="faq-more-title" containerClassName="text-center">
        <h2 id="faq-more-title" className="text-section ta:text-[1.6rem] ta:sm:text-3xl">
          {copy.more.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-body text-ink-muted ta:text-base">
          {copy.more.text}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink
            href={whatsappHref(t.whatsapp.question)}
            external
            variant="whatsapp"
            wrap
          >
            <WhatsAppIcon size={18} />
            {copy.more.ask}
          </ButtonLink>
          <ButtonLink href={localizedHref(locale, "/contact")} variant="outline" wrap>
            {t.nav.contact}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
