"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Image from "next/image";
import Section from "../ui/Section";
import Button from "../ui/Button";

export default function WhyJashokai() {
  const { t } = useI18n();
  const about = t.home.about;
  return (
    <Section
      id="about"
      background="offwhite"
      ariaLabel={about.ariaLabel}
      className="!py-12 sm:!py-16 lg:!py-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-[48fr_52fr] md:gap-12 lg:gap-14">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-navy/5 md:aspect-auto md:h-full md:min-h-[420px]">
          <Image
            src="/images/classroom.png"
            alt={about.imageAlt}
            fill
            sizes="(min-width: 768px) 48vw, 100vw"
            className="object-cover brightness-110 contrast-105 md:object-contain"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              {about.eyebrow}
            </span>
            <span className="text-sm font-medium italic text-muted">
              {about.tagline}
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {about.headingPrefix}
            <span className="text-gold">{about.headingHighlight}</span>
            {about.headingSuffix}
          </h2>

          <div className="flex flex-col gap-3 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="border-l-2 border-gold pl-4 text-base font-semibold text-navy sm:text-lg">
            {about.quotePrefix}
            <span className="text-gold">{about.quoteHighlight}</span>
          </p>

          <div>
            <Button href="#about" variant="primary">
              {about.cta}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
