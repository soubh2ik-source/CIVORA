import { Building2, CheckCircle2, Users } from 'lucide-react';
import { HeroStatItem, siteConfig } from '../../config/siteConfig';

function StatIcon({ icon }: { icon: HeroStatItem['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--civora-ink-secondary)] stroke-[1.6]';
  if (icon === 'users') return <Users className={cls} aria-hidden="true" />;
  if (icon === 'check') return <CheckCircle2 className={cls} aria-hidden="true" />;
  return <Building2 className={cls} aria-hidden="true" />;
}

/**
 * Editable Bottom Hero Stats & Tagline Strip Layer
 * Features 3 metrics separated by crisp 1px vertical hairlines
 * and the right-aligned tagline with horizontal rule.
 */
export function StatsStrip() {
  const { stats } = siteConfig.hero;

  return (
    <div
      data-layer="hero-stats-strip"
      style={{ animationDelay: '440ms' }}
      className="animate-hero-rise relative z-10 border-t border-[var(--civora-line-hairline)] bg-[var(--civora-bg-canvas)]/92 backdrop-blur-[2px]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        {/* 3 Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex items-center gap-3.5 ${
                idx > 0
                  ? 'sm:border-l sm:border-[var(--civora-line-hairline)] sm:pl-7 lg:pl-8'
                  : ''
              } ${idx < stats.length - 1 ? 'sm:pr-7 lg:pr-8' : ''}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)]">
                <StatIcon icon={stat.icon} />
              </span>
              <div>
                <div className="tabular-nums text-[20px] font-bold leading-[1.1] text-[var(--civora-ink-primary)] sm:text-[22px]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[13px] font-normal leading-[1.3] text-[var(--civora-ink-muted)]">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Tagline with Horizontal Lining */}
        <div className="flex items-center gap-3.5 self-start lg:self-auto">
          <span
            aria-hidden="true"
            className="inline-block h-[1px] w-10 bg-[var(--civora-ink-muted)]/60"
          />
          <span className="text-[13px] font-medium tracking-[0.01em] text-[var(--civora-ink-secondary)]">
            {siteConfig.brand.tagline}
          </span>
        </div>
      </div>
    </div>
  );
}
