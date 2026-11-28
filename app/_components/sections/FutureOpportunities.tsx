"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Image from "next/image";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const OPPORTUNITY_CARDS = [
  {
    image: "/images/future-opportunities/study-abroad.png",
    accent: "ocean" as const,
  },
  {
    image: "/images/future-opportunities/other-languages.png",
    accent: "palm" as const,
  },
  {
    image: "/images/future-opportunities/it-careers.png",
    accent: "navy" as const,
  },
];

const badgeAccent = {
  ocean: "bg-white/95 text-red-600",
  palm: "bg-white/95 text-red-600",
  navy: "bg-white/95 text-red-600",
} as const;

const topBorderAccent = {
  ocean: "from-ocean via-gold to-ocean-light",
  palm: "from-palm via-gold to-palm-light",
  navy: "from-navy via-gold to-navy-light",
} as const;

export default function FutureOpportunities() {
  const { t } = useI18n();
  const futureOpportunities = t.home.futureOpportunities;
  return (
    <Section id="future-opportunities" background="white" ariaLabel={futureOpportunities.ariaLabel}>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionHeading
            eyebrow={futureOpportunities.eyebrow}
            title={futureOpportunities.title}
            description={futureOpportunities.description}
            align="center"
          />
          <span className="h-[3px] w-14 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OPPORTUNITY_CARDS.map(({ image, accent }, index) => {
            const { phase, title, description } = futureOpportunities.items[index];

            return (
              <div
                key={image}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_30px_-12px_rgba(10,31,68,0.18)] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-14px_rgba(10,31,68,0.28)]"
              >
                <span
                  className={`h-1 w-full shrink-0 bg-gradient-to-r ${topBorderAccent[accent]}`}
                />
                <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-white">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain object-center"
                  />
                  <span
                    className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide shadow-sm ${badgeAccent[accent]}`}
                  >
                    {phase}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="text-lg font-semibold text-navy">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2 pt-2 text-center">
          <span className="h-px w-10 bg-gold/50" />
          <p className="text-base font-semibold text-navy">{futureOpportunities.footerTitle}</p>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {futureOpportunities.footerDescription}
          </p>
        </div>
      </div>
    </Section>
  );
}
