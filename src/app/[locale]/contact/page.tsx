import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ContactCards } from "@/components/sections/contact/ContactCards";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { MapSection } from "@/components/sections/contact/MapSection";
import { DeliveryAreas } from "@/components/sections/home/DeliveryAreas";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { format } from "@/i18n/format";
import { localBusinessJsonLd } from "@/lib/jsonLd";
import { pageMetadata, pageTitle } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/contact",
    title: pageTitle(t.contact.meta.title),
    description: t.contact.meta.description,
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const copy = t.contact;
  return (
    <>
      <JsonLd
        data={localBusinessJsonLd(
          locale,
          format(t.meta.description, { area: site.serviceArea[locale] }),
        )}
      />
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        lead={copy.hero.lead}
      />
      <Section
        labelledBy="reach-title"
        containerClassName="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"
      >
        <div>
          <SectionHeading
            id="reach-title"
            eyebrow={copy.cards.eyebrow}
            title={copy.cards.title}
            align="left"
            className="mb-8"
          />
          <ContactCards />
        </div>
        <ContactForm />
      </Section>
      <MapSection />
      <DeliveryAreas tone="sage" />
    </>
  );
}
