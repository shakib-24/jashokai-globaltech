"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Badge from "../ui/Badge";

export default function Teachers() {
  const { t } = useI18n();
  const teachers = t.home.teachers;
  return (
    <Section id="teachers" background="white" ariaLabel={teachers.ariaLabel}>
      <div className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={teachers.eyebrow}
          title={teachers.title}
          description={teachers.description}
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {teachers.profiles.map((teacher) => (
            <div
              key={teacher.initials}
              className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-offwhite p-6 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/10 text-lg font-semibold text-navy">
                {teacher.initials}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-base font-semibold text-navy">{teacher.name}</span>
                <span className="text-sm text-muted">{teacher.role}</span>
              </div>
              <Badge variant="red">{teachers.badgeLabel}</Badge>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted">
          {teachers.devNote}
        </p>
      </div>
    </Section>
  );
}
