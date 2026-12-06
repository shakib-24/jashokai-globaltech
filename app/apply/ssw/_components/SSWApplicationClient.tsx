"use client";

import { useI18n } from "../../../_i18n/I18nContext";
import Section from "../../../_components/ui/Section";
import SectionHeading from "../../../_components/ui/SectionHeading";
import { ApplicationProvider } from "../_context/ApplicationContext";
import Wizard from "./Wizard";

export default function SSWApplicationClient() {
  const { t } = useI18n();
  const ssw = t.sswApply;

  return (
    <Section background="offwhite" ariaLabel={ssw.ariaLabel}>
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={ssw.eyebrow}
          title={ssw.title}
          description={ssw.description}
          align="left"
        />
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <ApplicationProvider>
          <Wizard />
        </ApplicationProvider>
      </div>
    </Section>
  );
}
