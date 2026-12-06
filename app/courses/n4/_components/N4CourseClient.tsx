"use client";

import Link from "next/link";
import { useI18n } from "../../../_i18n/I18nContext";
import Section from "../../../_components/ui/Section";
import SectionHeading from "../../../_components/ui/SectionHeading";
import Button from "../../../_components/ui/Button";
import Badge from "../../../_components/ui/Badge";
import { IconArrowRight, IconCheck, IconFlower } from "../../../_components/ui/icons";
import { buildWhatsAppLink } from "../../../_components/data/contact";

export default function N4CourseClient() {
  const { t } = useI18n();
  const c = t.coursesN4;

  return (
    <Section background="offwhite" ariaLabel={c.ariaLabel}>
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-navy"
          >
            ← {c.backToHome}
          </Link>

          <Badge variant="gold" className="w-fit">
            <IconFlower width={14} height={14} />
            {c.badge}
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {c.title}
          </h1>
          <p className="text-lg font-medium text-navy/80">{c.subtitle}</p>
          <p className="text-base leading-relaxed text-muted">{c.description}</p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button
              href={buildWhatsAppLink(c.title)}
              variant="primary"
              className="gap-2"
            >
              {c.ctaPrimary}
              <IconArrowRight width={18} height={18} />
            </Button>
            <Button href="/courses/n5" variant="outline">
              {c.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading title={c.overviewTitle} align="left" />
          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.overviewItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-line bg-offwhite p-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6">
          <SectionHeading title={c.curriculumTitle} align="left" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {c.curriculumModules.map((mod) => (
              <div
                key={mod.title}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-semibold text-navy">{mod.title}</h3>
                <ul className="flex flex-col gap-2 text-sm text-muted">
                  {mod.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <IconCheck
                        width={16}
                        height={16}
                        className="mt-0.5 shrink-0 text-palm"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading title={c.outcomesTitle} align="left" />
          <ul className="mt-5 flex flex-col gap-3 text-sm text-navy sm:text-base">
            {c.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5">
                <IconCheck
                  width={18}
                  height={18}
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">{c.ctaBannerTitle}</h2>
            <p className="text-sm text-white/75">{c.ctaBannerDesc}</p>
          </div>
          <Button href="/#contact" variant="primary" className="shrink-0">
            {c.ctaBannerButton}
          </Button>
        </div>
      </div>
    </Section>
  );
}
