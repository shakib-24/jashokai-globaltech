"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Section from "../ui/Section";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { IconCalendar } from "../ui/icons";

export default function UpcomingBatch() {
  const { t } = useI18n();
  const upcomingBatch = t.home.upcomingBatch;
  return (
    <Section id="notice" background="offwhite" ariaLabel={upcomingBatch.ariaLabel}>
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-palm/10 text-palm">
            <IconCalendar width={24} height={24} />
          </span>
          <div className="flex flex-col gap-2">
            <Badge variant="palm">{upcomingBatch.badge}</Badge>
            <h2 className="text-xl font-semibold text-navy sm:text-2xl">
              {upcomingBatch.title}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {upcomingBatch.description}
            </p>
          </div>
        </div>

        <Button href="#contact" variant="secondary" className="w-full sm:w-auto">
          {upcomingBatch.cta}
        </Button>
      </div>
    </Section>
  );
}
