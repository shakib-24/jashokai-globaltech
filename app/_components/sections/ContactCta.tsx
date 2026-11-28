"use client";

import { useI18n } from "../../_i18n/I18nContext";
import { useState, type FormEvent } from "react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const COURSE_IDS = ["n5", "n4", "n3", "jft-basic", "ssw"] as const;

const WHATSAPP_NUMBER = "819020575680";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormErrors = {
  name?: "nameRequired";
  email?: "emailRequired" | "emailInvalid";
  phone?: "phoneRequired";
  course?: "courseRequired";
};

export default function ContactCta() {
  const { t } = useI18n();
  const { ariaLabel, eyebrow, title, description, courseOptions, fields, whatsappTemplate } =
    t.home.contact;
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") as string | null)?.trim() ?? "";
    const email = (data.get("email") as string | null)?.trim() ?? "";
    const phone = (data.get("phone") as string | null)?.trim() ?? "";
    const courseId = data.get("course");
    const course = courseOptions[COURSE_IDS.findIndex((id) => id === courseId)];
    const message = (data.get("message") as string | null)?.trim() ?? "";

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "nameRequired";
    if (!email) {
      nextErrors.email = "emailRequired";
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "emailInvalid";
    }
    if (!phone) nextErrors.phone = "phoneRequired";
    if (!course) nextErrors.course = "courseRequired";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const whatsappMessage = [
      whatsappTemplate.greeting,
      "",
      whatsappTemplate.intro,
      "",
      `${whatsappTemplate.name}: ${name}`,
      `${whatsappTemplate.email}: ${email}`,
      `${whatsappTemplate.phone}: ${phone}`,
      `${whatsappTemplate.interestedIn}: ${course}`,
      "",
      whatsappTemplate.messageHeader,
      message || whatsappTemplate.noMessage,
      "",
      whatsappTemplate.closing,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <Section id="contact" background="navy" ariaLabel={ariaLabel}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[9fr_11fr] lg:gap-16">
        <div className="flex h-full flex-col gap-6">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="left"
            light
          />

          {/* Reserved space for a future Google Map / office location embed */}
          <div className="hidden min-h-[240px] flex-1 lg:block" />
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto flex w-full max-w-lg flex-col gap-4 rounded-[20px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] sm:p-7"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-navy">
              {fields.nameLabel}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="min-h-12 rounded-lg border border-line px-4 text-base text-navy placeholder:text-muted/70 outline-none transition-colors focus:border-gold"
              placeholder={fields.namePlaceholder}
            />
            {errors.name && (
              <p id="name-error" className="text-sm text-red-600">
                {fields[errors.name]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-navy">
              {fields.emailLabel}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="min-h-12 rounded-lg border border-line px-4 text-base text-navy placeholder:text-muted/70 outline-none transition-colors focus:border-gold"
              placeholder={fields.emailPlaceholder}
            />
            {errors.email && (
              <p id="email-error" className="text-sm text-red-600">
                {fields[errors.email]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-sm font-medium text-navy">
              {fields.phoneLabel}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="min-h-12 rounded-lg border border-line px-4 text-base text-navy placeholder:text-muted/70 outline-none transition-colors focus:border-gold"
              placeholder={fields.phonePlaceholder}
            />
            {errors.phone && (
              <p id="phone-error" className="text-sm text-red-600">
                {fields[errors.phone]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="course" className="text-sm font-medium text-navy">
              {fields.courseLabel}
            </label>
            <select
              id="course"
              name="course"
              defaultValue={COURSE_IDS[0]}
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? "course-error" : undefined}
              className="min-h-12 rounded-lg border border-line bg-white px-4 text-base text-navy outline-none transition-colors focus:border-gold"
            >
              {COURSE_IDS.map((id, index) => (
                <option key={id} value={id}>
                  {courseOptions[index]}
                </option>
              ))}
            </select>
            {errors.course && (
              <p id="course-error" className="text-sm text-red-600">
                {fields[errors.course]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm font-medium text-navy">
              {fields.messageLabel}
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              className="rounded-lg border border-line px-4 py-3 text-base text-navy placeholder:text-muted/70 outline-none transition-colors focus:border-gold"
              placeholder={fields.messagePlaceholder}
            />
          </div>

          <button
            type="submit"
            className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 text-base font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {fields.submitButton}
          </button>
        </form>
      </div>
    </Section>
  );
}
