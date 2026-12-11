import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useSectionWake } from '../hooks/useSectionWake';
import { CivoraLogo } from './CivoraLogo';

interface FooterSlide {
  id: string;
  src: string;
  alt: string;
  label: string;
}

const FOOTER_CREW_SLIDES: FooterSlide[] = [
  {
    id: 'streetlights',
    src: '/images/footer-workers-streetlights.jpg',
    alt: 'Municipal electrical technicians repairing a streetlight pole panel',
    label: 'Municipal Lighting · Streetlight Repair',
  },
  {
    id: 'road-repair',
    src: '/images/footer-workers-road-repair.jpg',
    alt: 'Public works crew repairing asphalt pavement near a pedestrian crosswalk',
    label: 'Public Works · Road & Crosswalk Repair',
  },
  {
    id: 'utility-team',
    src: '/images/footer-workers-civic-team.jpg',
    alt: 'City utility technicians servicing a municipal power cabinet beneath an overpass',
    label: 'Grid Operations · Utility Maintenance',
  },
];

const SLIDE_INTERVAL_MS = 2000;

/**
 * Right-side sliding civic crew visual pane matching the Hero cityscape's
 * monochrome slate-moss texture and warm alabaster mist blend.
 */
function FooterCrewSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FOOTER_CREW_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = FOOTER_CREW_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="City maintenance teams at work"
      className="relative min-h-[230px] overflow-hidden sm:min-h-[260px] lg:min-h-full"
    >
      {/* Horizontal sliding image track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {FOOTER_CREW_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${FOOTER_CREW_SLIDES.length}: ${slide.label}`}
            className="relative h-full min-h-[230px] w-full shrink-0 sm:min-h-[260px] lg:min-h-full"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading="lazy"
              className="h-full w-full object-cover object-[right_center] contrast-[1.12] saturate-[0.86]"
            />
          </div>
        ))}
      </div>

      {/* Desktop left-edge warm alabaster blend matching HeroVisualLayer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, var(--civora-bg-canvas) 0%, rgba(245,244,240,0.92) 18%, rgba(245,244,240,0.48) 38%, rgba(245,244,240,0.1) 58%, rgba(245,244,240,0) 74%)',
        }}
      />

      {/* Mobile/tablet top-edge blend so stacked image integrates cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, var(--civora-bg-canvas) 0%, rgba(245,244,240,0.55) 20%, rgba(245,244,240,0) 45%)',
        }}
      />

      {/* Slide label + accessible pause/marker controls */}
      <div className="absolute inset-x-4 bottom-3.5 z-10 flex flex-wrap items-center justify-end gap-2 lg:left-auto lg:right-5">
        <span className="rounded-full border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-canvas)]/90 px-3 py-1 text-[11.5px] font-semibold text-[var(--civora-green-deep)] backdrop-blur-xs">
          {activeSlide.label}
        </span>

        <div className="inline-flex items-center gap-0.5 rounded-full border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-canvas)]/90 px-1.5 py-0.5 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? 'Play footer slideshow' : 'Pause footer slideshow'}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--civora-green-deep)] transition-colors hover:bg-[var(--civora-bg-badge)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--civora-green-deep)]"
          >
            {paused ? (
              <Play className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
          </button>

          {FOOTER_CREW_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1} of ${FOOTER_CREW_SLIDES.length}: ${slide.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--civora-green-deep)]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-4 bg-[var(--civora-green-deep)]'
                      : 'w-1.5 bg-[var(--civora-ink-muted)]/45 hover:bg-[var(--civora-ink-muted)]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const footerWake = useSectionWake<HTMLElement>();

  return (
    <footer
      ref={footerWake.ref}
      data-wake={footerWake.visible}
      className="overflow-hidden border-t border-[var(--civora-line-hairline)] bg-[var(--civora-bg-canvas)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[1.28fr_0.92fr]">
        {/* Existing Footer Brand & Navigation Columns */}
        <div className="px-4 py-12 sm:px-6 lg:py-12 lg:pl-10 lg:pr-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.55fr_0.75fr_1.15fr]">
            <div className="wake-text">
              <CivoraLogo />
              <p className="mt-4 max-w-[44ch] text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
                {siteConfig.footer.summary}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span aria-hidden="true" className="h-[1px] w-8 bg-[var(--civora-line-hairline)]" />
                <span className="text-[13px] font-medium text-[var(--civora-ink-muted)]">
                  {siteConfig.brand.tagline}
                </span>
              </div>
            </div>

            <div style={{ transitionDelay: '70ms' }} className="wake-text">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--civora-ink-muted)]">
                Platform
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                {siteConfig.navigation.items.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[var(--civora-ink-secondary)] transition-colors hover:text-[var(--civora-ink-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ transitionDelay: '140ms' }} className="wake-text">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--civora-ink-muted)]">
                City Support
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--civora-ink-secondary)]">
                <li>
                  <Link to="/get-started" className="hover:text-[var(--civora-ink-primary)]">
                    Citizen &amp; Team Portal
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-[var(--civora-ink-primary)]">
                    Management Console
                  </Link>
                </li>
                <li className="font-mono-code text-[13px] text-[var(--civora-ink-muted)]">
                  {siteConfig.brand.email}
                </li>
                <li className="font-mono-code whitespace-nowrap text-[13px] text-[var(--civora-ink-muted)]">
                  Helpline: {siteConfig.brand.helpline}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dedicated 2s Auto-Sliding Civic Crew Visual */}
        <FooterCrewSlideshow />
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[var(--civora-line-subtle)]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-6 text-[13px] text-[var(--civora-ink-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} {siteConfig.footer.copyright}. All rights reserved.</p>
          <p>Built for transparent civic reporting &amp; management response.</p>
        </div>
      </div>
    </footer>
  );
}
