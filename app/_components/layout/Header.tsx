"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BrandLockup from "./BrandLockup";
import Container from "../ui/Container";
import { FlagIcon } from "../ui/flags";
import { IconCheck } from "../ui/icons";
import { useI18n } from "../../_i18n/I18nContext";
import type { Locale } from "../../_i18n/types";

const NAV_LINK_CLASS =
  "relative text-sm font-medium text-navy/80 transition-colors hover:text-navy after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-red after:transition-all after:duration-200 hover:after:w-full";

const LANGUAGES: readonly { locale: Locale; name: string }[] = [
  { locale: "en", name: "English" },
  { locale: "ja", name: "日本語" },
  { locale: "bn", name: "বাংলা" },
];

function ChevronDown({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LanguageSelector({ align = "left" }: { align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();
  const selected = LANGUAGES.find((lang) => lang.locale === locale) ?? LANGUAGES[0];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageSelectorLabel}
        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy transition-colors hover:text-navy/70"
      >
        <FlagIcon locale={selected.locale} className="h-3.5 w-5 shrink-0" />
        {selected.name}
        <ChevronDown className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute top-full z-10 mt-2 w-48 overflow-hidden rounded-2xl border border-line bg-white py-2 shadow-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {LANGUAGES.map((lang) => {
            const isSelected = lang.locale === selected.locale;
            return (
              <li key={lang.locale}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setLocale(lang.locale);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-offwhite ${
                    isSelected ? "bg-offwhite font-semibold text-navy" : "font-medium text-navy/80"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FlagIcon locale={lang.locale} className="h-3.5 w-5 shrink-0" />
                    {lang.name}
                  </span>
                  {isSelected && <IconCheck width={14} height={14} strokeWidth={2.25} className="shrink-0 text-red" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

type NavLinkItem = { label: string; href: string };

function CoursesDropdown({
  label,
  links,
}: {
  label: string;
  links: readonly NavLinkItem[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1 ${NAV_LINK_CLASS} ${open ? "text-navy after:w-full" : ""}`}
      >
        {label}
        <ChevronDown className={`text-navy/50 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-full z-10 mt-2 w-56 overflow-hidden rounded-2xl border border-line bg-white py-2 shadow-xl"
        >
          {links.map((link) => (
            <li key={link.href + link.label} role="none">
              <Link
                href={link.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-left text-sm font-medium text-navy/80 transition-colors hover:bg-offwhite hover:text-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MobileCoursesAccordion({
  label,
  links,
  onNavigate,
}: {
  label: string;
  links: readonly NavLinkItem[];
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li className="w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl text-center text-base font-medium text-navy transition-colors hover:bg-offwhite"
      >
        {label}
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="flex flex-col items-center gap-0.5 pb-1">
          {links.map((link) => (
            <li key={link.href + link.label} className="w-full">
              <Link
                href={link.href}
                onClick={onNavigate}
                className="flex min-h-11 w-full items-center justify-center rounded-xl text-center text-sm font-medium text-navy/70 transition-colors hover:bg-offwhite hover:text-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useI18n();

  const navLinks: readonly NavLinkItem[] = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.sswSupport, href: "/apply/ssw" },
    { label: t.nav.resources, href: "/#jlpt-prep" },
    { label: t.nav.about, href: "/#about" },
  ];

  const coursesLinks: readonly NavLinkItem[] = [
    { label: t.nav.coursesMenu.n5, href: "/courses/n5" },
    { label: t.nav.coursesMenu.n4, href: "/courses/n4" },
    { label: t.nav.coursesMenu.jlptPrep, href: "/#jlpt-prep" },
    { label: t.nav.coursesMenu.jftPrep, href: "/#jlpt-prep" },
  ];

  const utilityLinks: readonly NavLinkItem[] = [
    { label: t.nav.faq, href: "/#faq" },
    { label: t.nav.blog, href: "#" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-shadow ${
        scrolled ? "shadow-[0_4px_12px_rgba(16,24,40,0.06)]" : ""
      }`}
    >
      {/* Top utility bar */}
      <div className="hidden border-b border-line lg:block">
        <Container className="flex h-8 items-center justify-between">
          <LanguageSelector />
          <div className="flex items-center gap-5">
            {utilityLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-xs font-medium text-muted transition-colors hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>

      {/* Main navbar */}
      <div className="border-b border-line">
        <Container className="flex h-18 items-center justify-between gap-4 sm:h-20">
          <BrandLockup />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.slice(0, 1).map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK_CLASS}>
                {link.label}
              </Link>
            ))}
            <CoursesDropdown label={t.nav.courses} links={coursesLinks} />
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className={NAV_LINK_CLASS}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-red px-5 text-sm font-semibold text-red transition-colors hover:bg-red/5"
            >
              {t.nav.contact}
            </Link>
            <Link
              href="/apply"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-red px-5 text-sm font-semibold text-white transition-colors hover:bg-red-dark"
            >
              {t.nav.apply}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSelector align="right" />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-navy"
            >
              {menuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </Container>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-b border-line bg-white px-5 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col items-center gap-0.5 py-1">
            {navLinks.slice(0, 1).map((link) => (
              <li key={link.href} className="w-full">
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl text-center text-base font-medium text-navy transition-colors hover:bg-offwhite"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <MobileCoursesAccordion
              label={t.nav.courses}
              links={coursesLinks}
              onNavigate={() => setMenuOpen(false)}
            />
            {navLinks.slice(1).map((link) => (
              <li key={link.href} className="w-full">
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl text-center text-base font-medium text-navy transition-colors hover:bg-offwhite"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-center gap-2.5 pt-1">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-red text-sm font-semibold text-red transition-colors hover:bg-red/5"
            >
              {t.nav.contact}
            </Link>
            <Link
              href="/apply"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-red text-sm font-semibold text-white transition-colors hover:bg-red-dark"
            >
              {t.nav.apply}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
