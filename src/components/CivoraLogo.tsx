import { siteConfig } from '../config/siteConfig';

interface CivoraLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Editable Brand Mark Layer:
 * Geometric segmented "C" mark + CIVORA uppercase wordmark.
 */
export function CivoraLogo({ className = '', showWordmark = true }: CivoraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top-left to bottom-left deep forest green arc */}
        <path
          d="M14 3C7.92487 3 3 7.92487 3 14C3 20.0751 7.92487 25 14 25V20.2C10.5758 20.2 7.8 17.4242 7.8 14C7.8 10.5758 10.5758 7.8 14 7.8V3Z"
          fill="#132920"
        />
        {/* Upper-right civic accent wedge */}
        <path
          d="M15.4 3.1C18.9 3.55 21.95 5.65 23.55 8.65L19.35 10.9C18.45 9.25 16.95 8.1 15.4 7.85V3.1Z"
          fill="#2D6A4F"
        />
        {/* Lower-right deep green wedge */}
        <path
          d="M15.4 24.9C18.9 24.45 21.95 22.35 23.55 19.35L19.35 17.1C18.45 18.75 16.95 19.9 15.4 20.15V24.9Z"
          fill="#132920"
        />
      </svg>
      {showWordmark && (
        <span className="text-[15px] font-bold tracking-[0.18em] text-[var(--civora-ink-primary)]">
          {siteConfig.brand.name}
        </span>
      )}
    </span>
  );
}
