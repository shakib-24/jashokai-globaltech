"use client";

import { useI18n } from "../../_i18n/I18nContext";
import Image from "next/image";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function Hero() {
  const { t } = useI18n();
  const hero = t.home.hero;
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/Hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_30%] lg:object-[50%_25%]"
        />
        {/* Mobile/tablet: full-width text needs a uniform scrim over the whole image */}
        <div className="absolute inset-0 bg-navy/65 lg:hidden" />
        {/* Desktop: text sits only on the left, so keep the right side (Fuji + pagoda) bright */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(to right, rgba(8,30,65,0.88) 0%, rgba(8,30,65,0.60) 40%, rgba(8,30,65,0.10) 75%, transparent 100%)",
          }}
        />
      </div>

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="flex flex-col items-start gap-6">
          <Badge variant="light">{hero.badge}</Badge>

          <h1 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="max-w-lg text-lg font-medium text-gold-light">
            {hero.subtitle}
          </p>

          <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {hero.description}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="#courses" variant="primary" className="w-full sm:w-auto">
              {hero.primaryCta}
            </Button>
            <Button href="#contact" variant="outline-light" className="w-full sm:w-auto">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
