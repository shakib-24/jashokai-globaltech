"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Image from "next/image";
import Link from "next/link";
import Section from "../ui/Section";
import {
  IconFlower,
  IconGraduationCap,
  IconBriefcase,
  IconCheck,
  IconArrowRight,
} from "../ui/icons";

const COURSE_CARDS = [
  {
    icon: IconFlower,
    accent: "sakura",
    image: "/images/courses/n5.jpg",
    objectPosition: "35% 50%",
    href: "/courses/n5",
  },
  {
    icon: IconFlower,
    accent: "ocean",
    image: "/images/courses/n4.jpg",
    objectPosition: "50% 40%",
    href: "/courses/n4",
  },
  {
    icon: IconGraduationCap,
    accent: "navy",
    image: "/images/courses/jlpt.jpg",
    objectPosition: "55% 45%",
    href: undefined,
  },
  {
    icon: IconBriefcase,
    accent: "palm",
    image: "/images/courses/jft.jpg",
    objectPosition: "50% 60%",
    href: undefined,
  },
] as const;

const ACCENTS = {
  sakura: {
    icon: "text-sakura",
    category: "text-sakura-light",
    divider: "bg-sakura",
    check: "text-sakura",
    rgb: "193,73,83",
  },
  ocean: {
    icon: "text-ocean",
    category: "text-ocean-light",
    divider: "bg-ocean",
    check: "text-ocean",
    rgb: "27,79,145",
  },
  palm: {
    icon: "text-palm",
    category: "text-palm-light",
    divider: "bg-palm",
    check: "text-palm",
    rgb: "47,107,79",
  },
  navy: {
    icon: "text-gold",
    category: "text-gold-light",
    divider: "bg-gold",
    check: "text-gold",
    rgb: "10,31,68",
  },
} as const;

export default function JapaneseCourses() {
  const { t } = useI18n();
  const courses = t.home.courses;
  return (
    <Section
      id="courses"
      background="white"
      ariaLabel={courses.ariaLabel}
      className="!py-12 sm:!py-16 lg:!py-20"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            {courses.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {courses.title}
          </h2>
          <div aria-hidden className="flex items-center gap-2">
            <span className="h-px w-8 bg-gold/50" />
            <IconFlower width={16} height={16} className="text-gold" />
            <span className="h-px w-8 bg-gold/50" />
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {courses.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_CARDS.map((card, index) => {
            const course = { ...card, ...courses.items[index] };
            const Icon = course.icon;
            const accent = ACCENTS[course.accent];

            return (
              <div
                key={card.image}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm"
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: course.objectPosition }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, rgba(${accent.rgb},0.85) 0%, rgba(${accent.rgb},0.35) 42%, rgba(${accent.rgb},0) 75%)`,
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                      <Icon width={18} height={18} className={accent.icon} />
                    </span>
                    <div className="flex flex-col gap-0.5 pb-0.5">
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.12em] ${accent.category}`}
                      >
                        {course.category}
                      </span>
                      <span className="text-lg font-bold leading-tight text-white">
                        {course.title}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col gap-3 px-5 py-5">
                  <svg
                    aria-hidden
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 text-navy opacity-[0.04]"
                  >
                    <path
                      d="M0 25h100M0 50h100M0 75h100M25 0v100M50 0v100M75 0v100"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-1 flex-col gap-3">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {course.level}
                      </span>
                      <span className={`h-px w-8 ${accent.divider}`} />
                    </div>

                    <ul className="flex flex-1 flex-col gap-2">
                      {course.areas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-sm text-navy/80"
                        >
                          <IconCheck
                            width={16}
                            height={16}
                            strokeWidth={2}
                            className={`shrink-0 ${accent.check}`}
                          />
                          {area}
                        </li>
                      ))}
                    </ul>

                    {course.href && (
                      <Link
                        href={course.href}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-navy"
                      >
                        {courses.learnMore}
                        <IconArrowRight width={14} height={14} strokeWidth={2.25} />
                      </Link>
                    )}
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
