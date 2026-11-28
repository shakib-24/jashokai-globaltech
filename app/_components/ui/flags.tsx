import { useId, type SVGProps } from "react";
import type { Locale } from "../../_i18n/types";

type FlagProps = SVGProps<SVGSVGElement>;

const BASE_PROPS = {
  width: 24,
  height: 16,
  viewBox: "0 0 24 16",
  "aria-hidden": true as const,
};

export function FlagGB({ className = "", ...props }: FlagProps) {
  const clipId = useId();
  return (
    <svg
      {...BASE_PROPS}
      className={`rounded-[2px] ring-1 ring-black/10 ${className}`}
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="24" height="16" rx="1.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
      </g>
    </svg>
  );
}

export function FlagJP({ className = "", ...props }: FlagProps) {
  return (
    <svg
      {...BASE_PROPS}
      className={`rounded-[2px] ring-1 ring-black/15 ${className}`}
      {...props}
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="4.8" fill="#BC002D" />
    </svg>
  );
}

export function FlagBD({ className = "", ...props }: FlagProps) {
  return (
    <svg
      {...BASE_PROPS}
      className={`rounded-[2px] ring-1 ring-black/10 ${className}`}
      {...props}
    >
      <rect width="24" height="16" fill="#006A4E" />
      <circle cx="10.8" cy="8" r="5" fill="#F42A41" />
    </svg>
  );
}

const FLAG_COMPONENTS: Record<Locale, typeof FlagGB> = {
  en: FlagGB,
  ja: FlagJP,
  bn: FlagBD,
};

export function FlagIcon({ locale, ...props }: FlagProps & { locale: Locale }) {
  const Component = FLAG_COMPONENTS[locale];
  return <Component {...props} />;
}
