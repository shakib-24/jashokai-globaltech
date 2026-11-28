"use client";

import { useI18n } from "../../_i18n/I18nContext";
import { useState } from "react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import { IconPlus, IconMinus } from "../ui/icons";

export default function Faq() {
  const { t } = useI18n();
  const faq = t.home.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" background="offwhite" ariaLabel={faq.ariaLabel}>
      <div className="mx-auto flex w-full max-w-[1050px] flex-col gap-10">
        <SectionHeading
          eyebrow={faq.eyebrow}
          title={faq.title}
          description={faq.description}
          align="center"
        />

        <div className="flex flex-col gap-3 sm:gap-4">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            const number = String(index + 1).padStart(2, "0");

            return (
              <div
                key={panelId}
                className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors duration-200 ${
                  isOpen ? "border-gold/40 shadow-md" : "border-line hover:border-gold/40"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center gap-3 px-5 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
                  >
                    <span className="w-6 shrink-0 text-sm font-bold tabular-nums text-gold sm:w-7 sm:text-base">
                      {number}
                    </span>
                    <span
                      className={`flex-1 text-sm font-bold leading-snug transition-colors duration-200 sm:text-base ${
                        isOpen ? "text-gold" : "text-navy"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen ? "border-gold bg-gold text-white" : "border-line bg-white text-navy/60"
                      }`}
                    >
                      {isOpen ? <IconMinus width={16} height={16} /> : <IconPlus width={16} height={16} />}
                    </span>
                  </button>
                </h3>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className="flex gap-3 px-5 pb-5 sm:gap-4 sm:px-6 sm:pb-6"
                    >
                      <span className="w-6 shrink-0 sm:w-7" />
                      <div className="flex-1 rounded-r-md border-l-2 border-gold/50 bg-gold/5 py-3 pl-4 pr-3">
                        <p className="text-sm leading-relaxed text-muted sm:text-base">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
