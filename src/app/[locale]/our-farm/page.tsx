import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FarmCare } from "@/components/sections/farm/FarmCare";
import { FarmJourney } from "@/components/sections/farm/FarmJourney";
import { FarmVisit } from "@/components/sections/farm/FarmVisit";
import { HygieneQuality } from "@/components/sections/farm/HygieneQuality";
import { FarmGallery } from "@/components/sections/home/FarmGallery";
import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { farmGallery, farmHeroImage } from "@/data/farm";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata, pageTitle } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/our-farm">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/our-farm",
    title: pageTitle(t.farm.meta.title),
    description: t.farm.meta.description,
  });
}

export default async function OurFarmPage({ params }: PageProps<"/[locale]/our-farm">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const hero = t.farm.hero;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        image={farmHeroImage}
        imageAlt={hero.imageAlt}
        placeholderLabel={hero.imagePlaceholder}
      >
        <ButtonLink href="#visit" size="lg" wrap className="mt-7">
          {hero.bookVisit} <ArrowRightIcon size={18} />
        </ButtonLink>
      </PageHero>
      <FarmCare />
      <FarmJourney />
      <HygieneQuality />
      <FarmGallery items={farmGallery} tone="sage" />
      <FarmVisit />
    </>
  );
}
