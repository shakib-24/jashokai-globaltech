import type { Locale } from "./types";

const STORAGE_KEY = "jashokai_locale";
export const DEFAULT_LOCALE: Locale = "en";

type Listener = () => void;

let currentLocale: Locale = DEFAULT_LOCALE;
const listeners = new Set<Listener>();

function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "ja" || value === "bn";
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): Locale {
  return currentLocale;
}

export function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function hydrateLocale(): void {
  if (typeof window === "undefined") return;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored) && stored !== currentLocale) {
      currentLocale = stored;
      emit();
    }
  } catch {
    // ignore storage access errors
  }
}

export function setLocale(next: Locale): void {
  if (next === currentLocale) return;
  currentLocale = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage access errors
    }
  }
  emit();
}
