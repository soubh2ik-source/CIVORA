import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

/**
 * Editable Hero Visual Layer Stack (Right Side of Hero):
 * - Layer A: Monochrome Cityscape Photo (with smooth left warm off-white fade)
 * - Layer B: Geometric Arc / Radar SVG Overlay (toggleable via siteConfig)
 * - Layer C: Floating Status Pin (toggleable via siteConfig)
 */
export function HeroVisualLayer() {
  const { layers } = siteConfig.hero;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[320px] w-full select-none sm:h-[380px] lg:absolute lg:inset-y-0 lg:left-[18%] lg:right-0 lg:h-[calc(100%-82px)] lg:w-[82%]"
    >
      {/* Layer A: Cityscape Architectural Photo */}
      {layers.showCityscape && (
        <div
          data-layer="hero-cityscape"
          className="animate-hero-rise-visual absolute inset-0 overflow-hidden"
        >
          <img
            src={layers.cityscapeImage}
            alt={layers.cityscapeAlt}
            className="h-full w-full object-cover object-[center_top] contrast-[1.16] brightness-[0.97] saturate-[0.82]"
          />
          {/* Left-edge warm off-white fade so left hero text stays crisp while keeping buildings & rooftops clear */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, var(--civora-bg-canvas) 0%, var(--civora-bg-canvas) 24%, rgba(245,244,240,0.88) 36%, rgba(245,244,240,0.2) 48%, rgba(245,244,240,0) 60%)',
            }}
          />
        </div>
      )}

      {/* Layer B: Geometric Arc / Radar Overlay */}
      {layers.showArcOverlay && (
        <div
          data-layer="hero-arc-overlay"
          className="absolute right-[6%] top-[8%] h-[86%] w-[78%] max-w-[540px] lg:right-[11%]"
        >
          <svg
            viewBox="0 0 500 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
          >
            <path
              d="M250 40 A210 210 0 0 0 40 250 L250 250 Z"
              fill="var(--civora-arc-fill)"
            />
            <circle
              cx="250"
              cy="250"
              r="210"
              stroke="var(--civora-arc-stroke)"
              strokeWidth="1.15"
            />
            <line
              x1="250"
              y1="40"
              x2="250"
              y2="250"
              stroke="var(--civora-arc-stroke)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
          </svg>
        </div>
      )}

      {/* Layer C: Floating Status Pin */}
      {layers.showFloatingPin && (
        <div
          data-layer="hero-floating-pin"
          className="absolute right-[6%] top-[24%] flex flex-col items-center sm:right-[9%] lg:right-[8%] lg:top-[27%]"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-white)] px-3.5 py-2 shadow-[var(--civora-shadow-floating)]">
            <CheckCircle2
              className="h-4 w-4 text-[var(--civora-green-accent)]"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap text-[12px] font-semibold tracking-tight text-[var(--civora-ink-primary)]">
              {layers.floatingPinLabel}
            </span>
          </div>
          <span className="h-14 w-[1px] bg-[var(--civora-ink-primary)]/20 sm:h-18" />
          <span className="h-2 w-2 rounded-full bg-[var(--civora-green-deep)] ring-4 ring-[var(--civora-bg-white)]/65" />
        </div>
      )}
    </div>
  );
}
