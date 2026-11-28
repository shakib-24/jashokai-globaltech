"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { IconChat, IconUsers, IconMic, IconClipboard } from "../ui/icons";

const ICONS = [IconChat, IconUsers, IconMic, IconClipboard] as const;

export default function TeachingMethod() {
  const { t } = useI18n();
  const teachingMethod = t.home.teachingMethod;
  return (
    <Section background="navy" ariaLabel={teachingMethod.ariaLabel}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={teachingMethod.eyebrow}
          title={teachingMethod.title}
          description={teachingMethod.description}
          align="center"
          light
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ICONS.map((Icon, index) => {
            const { title, description } = teachingMethod.items[index];

            return (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-light">
                  <Icon width={22} height={22} />
                </span>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
