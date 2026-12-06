import type { Dictionary } from "../../../_i18n/types";
import type {
  EducationEntry,
  FieldErrors,
  PersonalInfo,
  QualificationEntry,
  SSWApplication,
  SSWInfo,
  WorkEntry,
} from "./types";

type ValidationMessages = Dictionary["sswApply"]["validation"];

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KATAKANA_PATTERN = /^[゠-ヿー・\s]+$/u;

export type ListErrors = {
  listError?: string;
  entries: Record<string, FieldErrors>;
};

export function validatePersonal(p: PersonalInfo, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!p.fullName.trim()) errors.fullName = v?.fullNameRequired ?? "Full name is required.";
  if (!p.nameKatakana.trim()) {
    errors.nameKatakana = v?.katakanaRequired ?? "Name in Katakana is required.";
  } else if (!KATAKANA_PATTERN.test(p.nameKatakana.trim())) {
    errors.nameKatakana = v?.katakanaInvalid ?? "Please enter the name using Katakana characters only.";
  }
  if (!p.dateOfBirth) errors.dateOfBirth = v?.dobRequired ?? "Date of birth is required.";
  if (!p.gender) errors.gender = v?.genderRequired ?? "Please select an option.";
  if (!p.nationality.trim()) errors.nationality = v?.nationalityRequired ?? "Nationality is required.";
  if (!p.currentAddress.trim())
    errors.currentAddress = v?.addressRequired ?? "Current address is required.";
  if (!p.phone.trim()) errors.phone = v?.phoneRequired ?? "Phone number is required.";
  if (!p.email.trim()) {
    errors.email = v?.emailRequired ?? "Email address is required.";
  } else if (!EMAIL_PATTERN.test(p.email.trim())) {
    errors.email = v?.emailInvalid ?? "Please enter a valid email address.";
  }
  return errors;
}

export function validateEducationEntry(e: EducationEntry, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!e.schoolName.trim()) errors.schoolName = v?.schoolNameRequired ?? "School / institution name is required.";
  if (!e.startYear) errors.startYear = v?.startYearRequired ?? "Start year is required.";
  if (!e.startMonth) errors.startMonth = v?.startMonthRequired ?? "Start month is required.";
  if (!e.status) errors.status = v?.statusRequired ?? "Please select a status.";
  if (e.status && e.status !== "Currently Enrolled") {
    if (!e.endYear) errors.endYear = v?.endYearRequired ?? "End year is required.";
    if (!e.endMonth) errors.endMonth = v?.endMonthRequired ?? "End month is required.";
  }
  return errors;
}

export function validateEducation(list: EducationEntry[], v?: ValidationMessages): ListErrors {
  const entries: Record<string, FieldErrors> = {};
  list.forEach((entry) => {
    const entryErrors = validateEducationEntry(entry, v);
    if (Object.keys(entryErrors).length > 0) entries[entry.id] = entryErrors;
  });
  return {
    listError: list.length === 0 ? (v?.educationListRequired ?? "Please add at least one education record.") : undefined,
    entries,
  };
}

export function validateWorkEntry(w: WorkEntry, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!w.companyName.trim()) errors.companyName = v?.companyNameRequired ?? "Company / organization name is required.";
  if (!w.country.trim()) errors.country = v?.countryRequired ?? "Country is required.";
  if (!w.jobTitle.trim()) errors.jobTitle = v?.jobTitleRequired ?? "Job title / position is required.";
  if (!w.employmentType) errors.employmentType = v?.employmentTypeRequired ?? "Please select an employment type.";
  if (!w.startYear) errors.startYear = v?.startYearRequired ?? "Start year is required.";
  if (!w.startMonth) errors.startMonth = v?.startMonthRequired ?? "Start month is required.";
  if (!w.currentlyWorking) {
    if (!w.endYear) errors.endYear = v?.endYearRequired ?? "End year is required.";
    if (!w.endMonth) errors.endMonth = v?.endMonthRequired ?? "End month is required.";
  }
  return errors;
}

export function validateWork(list: WorkEntry[], v?: ValidationMessages): ListErrors {
  const entries: Record<string, FieldErrors> = {};
  list.forEach((entry) => {
    const entryErrors = validateWorkEntry(entry, v);
    if (Object.keys(entryErrors).length > 0) entries[entry.id] = entryErrors;
  });
  return { entries };
}

export function validateQualificationEntry(q: QualificationEntry, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!q.type) errors.type = v?.qualificationTypeRequired ?? "Please select a qualification type.";
  if (!q.name.trim()) errors.name = v?.qualificationNameRequired ?? "Qualification / certificate name is required.";
  if (!q.datePassed) errors.datePassed = v?.datePassedRequired ?? "Date passed / obtained is required.";
  return errors;
}

export function validateQualifications(list: QualificationEntry[], v?: ValidationMessages): ListErrors {
  const entries: Record<string, FieldErrors> = {};
  list.forEach((entry) => {
    const entryErrors = validateQualificationEntry(entry, v);
    if (Object.keys(entryErrors).length > 0) entries[entry.id] = entryErrors;
  });
  return { entries };
}

export function validateSSWInfo(s: SSWInfo, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!s.desiredField) errors.desiredField = v?.sswFieldRequired ?? "Please select a desired SSW field.";
  return errors;
}

export function validateMotivation(app: SSWApplication, v?: ValidationMessages): FieldErrors {
  const errors: FieldErrors = {};
  if (!app.motivation.trim()) errors.motivation = v?.motivationRequired ?? "Please share your motivation.";
  if (!app.selfPR.trim()) errors.selfPR = v?.selfPrRequired ?? "Please share your self PR.";
  return errors;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function hasListErrors(errors: ListErrors): boolean {
  return Boolean(errors.listError) || Object.keys(errors.entries).length > 0;
}
