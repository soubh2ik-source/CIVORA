import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { DemoModal } from '../DemoModal';
import { HeroVisualLayer } from './HeroVisualLayer';
import { StatsStrip } from './StatsStrip';

/**
 * Hero Section — Faithful to the uploaded CIVORA mockup.
 * Composed of independently editable layers:
 * - Left Content Layer (Badge, Display Title, Subhead, Description, Dual CTAs)
 * - Right Visual Layer (Cityscape photo, optional Arc overlay & Floating pin)
 * - Bottom Stats Strip Layer
 */
export function HeroSection() {
  const [demoOpen, setDemoOpen] = useState(false);
  const { hero } = siteConfig;

  return (
    <section
      aria-label="CIVORA Hero"
      className="relative overflow-hidden border-b border-[var(--civora-line-subtle)] bg-[var(--civora-bg-canvas)]"
    >
      {/* Full-bleed desktop visual layer (positioned behind content) */}
      <div className="hidden lg:block">
        <HeroVisualLayer />
      </div>

      {/* Main Hero Canvas */}
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:min-h-[540px] lg:px-10 lg:pb-16 lg:pt-16">
        {/* Layer Group: Left Content */}
        <div data-layer="hero-content" className="relative z-10 max-w-[540px]">
          {/* Display Title */}
          <h1
            style={{ animationDelay: '60ms' }}
            className="animate-hero-rise text-[clamp(2.75rem,5.5vw,4.5rem)] font-extrabold leading-[var(--civora-leading-display)] tracking-[-0.03em] text-[var(--civora-ink-primary)]"
          >
            {hero.title}
          </h1>

          {/* Sub-headline: Report. Connect. Resolve. */}
          <p
            style={{ animationDelay: '160ms' }}
            className="animate-hero-rise mt-3 text-[clamp(1.65rem,3vw,2.35rem)] font-medium leading-[var(--civora-leading-subhead)] tracking-[-0.02em] text-[var(--civora-ink-primary)]"
          >
            {hero.subtitleLead}{' '}
            <span className="font-semibold text-[var(--civora-green-accent)]">
              {hero.subtitleAccent}
            </span>
          </p>

          {/* Supporting Statement */}
          <p
            style={{ animationDelay: '260ms' }}
            className="animate-hero-rise mt-5 max-w-[var(--civora-measure-hero)] text-[16px] leading-[var(--civora-leading-body)] text-[var(--civora-ink-secondary)] sm:text-[17px]"
          >
            {hero.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div
            style={{ animationDelay: '360ms' }}
            className="animate-hero-rise mt-8 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <Link
              to={hero.primaryCta.to}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[var(--civora-green-deep)] px-6 py-3 text-[15px] font-medium leading-none text-white transition-colors hover:bg-[var(--civora-green-deep-hover)]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="group inline-flex min-h-[46px] items-center gap-3 rounded-full px-2 py-2 text-[15px] font-medium leading-none text-[var(--civora-ink-primary)] transition-colors hover:text-[var(--civora-green-accent)]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--civora-ink-primary)]/40 bg-[var(--civora-bg-surface)] transition-colors group-hover:border-[var(--civora-green-accent)] group-hover:bg-[var(--civora-bg-badge)]">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              <span>{hero.secondaryCta.label}</span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Visual Composite */}
        <div className="mt-8 lg:hidden">
          <HeroVisualLayer />
        </div>
      </div>

      {/* Bottom Stats & Tagline Strip */}
      <StatsStrip />

      {/* Watch Demo Modal */}
      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  );
}
