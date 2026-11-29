import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getI18n } from "@/i18n/server";
import { FarmVisitForm } from "./FarmVisitForm";

/** "Visit the farm" section with the booking form. */
export async function FarmVisit() {
  const { t } = await getI18n();
  const copy = t.farm.visit;
  return (
    <Section
      id="visit"
      tone="tile"
      labelledBy="visit-title"
      containerClassName="max-w-3xl"
    >
      <SectionHeading
        id="visit-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />
      <div className="mt-10">
        <FarmVisitForm />
      </div>
    </Section>
  );
}
