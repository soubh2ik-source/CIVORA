import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageSquare, ThumbsUp } from 'lucide-react';
import { ISSUE_CATEGORIES } from '../data/civicReports';
import { useCivic } from '../context/CivicContext';
import { useSectionWake } from '../hooks/useSectionWake';
import { CategoryIcon } from '../components/CategoryIcon';
import { HeroSection } from '../components/hero/HeroSection';
import { StatusBadge, UrgencyBadge } from '../components/StatusBadge';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Report Issue',
    body: 'Choose a category—such as dark streetlights or delayed electricity—select your area, and submit in under a minute.',
  },
  {
    step: '02',
    title: 'Connect with Management',
    body: 'Reports route directly to the city management team with clear area grouping so crews see neighborhood hotspots immediately.',
  },
  {
    step: '03',
    title: 'Track & Resolve',
    body: 'Follow transparent status updates, expected repair times, and official management replies until the issue is verified fixed.',
  },
];

export function HomePage() {
  const { reports } = useCivic();

  const reportsWake = useSectionWake<HTMLElement>();
  const reportsGridWake = useSectionWake<HTMLDivElement>();
  const workflowWake = useSectionWake<HTMLElement>();
  const workflowGridWake = useSectionWake<HTMLDivElement>();
  const categoriesWake = useSectionWake<HTMLElement>();
  const categoriesGridWake = useSectionWake<HTMLDivElement>();
  const bridgeWake = useSectionWake<HTMLElement>();

  // Showcase top 3 active/recent area reports on Page 1
  const featuredReports = reports.slice(0, 3);

  return (
    <div>
      {/* 1. Exact Layered Hero Section + Stats Strip */}
      <HeroSection />

      {/* 2. Live Area Problems Snapshot */}
      <section
        ref={reportsWake.ref}
        data-wake={reportsWake.visible}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--civora-line-subtle)] pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
              Area-Wise Visibility
            </span>
            <h2
              style={{ transitionDelay: '60ms' }}
              className="wake-text mt-2 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[32px]"
            >
              Active Reports Across City Areas
            </h2>
            <p
              style={{ transitionDelay: '120ms' }}
              className="wake-text mt-2 max-w-[var(--civora-measure-prose)] text-[15px] leading-[1.55] text-[var(--civora-ink-secondary)]"
            >
              See which neighborhoods are experiencing streetlights out, delayed power supply, or
              infrastructure repairs right now.
            </p>
          </div>
          <Link
            to="/track"
            style={{ transitionDelay: '150ms' }}
            className="wake-text inline-flex shrink-0 items-center gap-2 text-[14px] font-semibold text-[var(--civora-green-deep)] transition-colors hover:text-[var(--civora-green-accent)]"
          >
            <span>Explore All Areas</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          ref={reportsGridWake.ref}
          data-wake={reportsGridWake.visible}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {featuredReports.map((report, index) => (
            <article
              key={report.id}
              style={{ transitionDelay: `${140 + index * 70}ms` }}
              className="wake-card flex flex-col justify-between rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6 hover:border-[var(--civora-green-accent)]/50"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code text-[12px] font-medium text-[var(--civora-ink-muted)]">
                    {report.id}
                  </span>
                  <StatusBadge status={report.status} />
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--civora-green-accent)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{report.area}</span>
                </div>

                <h3 className="mt-2 text-[17px] font-semibold leading-[1.35] text-[var(--civora-ink-primary)]">
                  {report.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-[14px] leading-[1.55] text-[var(--civora-ink-secondary)]">
                  {report.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--civora-line-subtle)] pt-4">
                <div className="flex items-center gap-2">
                  <UrgencyBadge urgency={report.urgency} />
                  <span className="inline-flex items-center gap-1 text-[12px] text-[var(--civora-ink-muted)]">
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="tabular-nums">{report.upvotes}</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[12px] text-[var(--civora-ink-muted)]">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{report.updates.length}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. How CIVORA Works (3-Step Flow) */}
      <section
        ref={workflowWake.ref}
        data-wake={workflowWake.visible}
        className="border-y border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="max-w-[560px]">
            <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
              Workflow
            </span>
            <h2
              style={{ transitionDelay: '60ms' }}
              className="wake-text mt-2 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[32px]"
            >
              Built to Close the Gap Between Citizens and City Teams
            </h2>
          </div>

          <div
            ref={workflowGridWake.ref}
            data-wake={workflowGridWake.visible}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {WORKFLOW_STEPS.map((item, index) => (
              <div
                key={item.step}
                style={{ transitionDelay: `${120 + index * 70}ms` }}
                className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
              >
                <span className="font-mono-code inline-flex h-8 items-center rounded-full bg-[var(--civora-bg-badge)] px-3 text-[12px] font-semibold text-[var(--civora-green-deep)]">
                  Step {item.step}
                </span>
                <h3 className="mt-4 text-[18px] font-semibold leading-[1.3] text-[var(--civora-ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Issue Categories — Category Grid Wake */}
      <section
        ref={categoriesWake.ref}
        data-wake={categoriesWake.visible}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
              Quick Report
            </span>
            <h2
              style={{ transitionDelay: '60ms' }}
              className="wake-text mt-2 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[32px]"
            >
              What Would You Like to Report?
            </h2>
          </div>
          <p
            style={{ transitionDelay: '120ms' }}
            className="wake-text max-w-[42ch] text-[14px] leading-[1.55] text-[var(--civora-ink-secondary)]"
          >
            Select a category to jump straight into the issue form with the right municipal team
            pre-routed.
          </p>
        </div>

        <div
          ref={categoriesGridWake.ref}
          data-wake={categoriesGridWake.visible}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ISSUE_CATEGORIES.map((cat, index) => (
            <Link
              key={cat.name}
              to={`/report?category=${encodeURIComponent(cat.name)}`}
              style={{ transitionDelay: `${120 + index * 65}ms` }}
              className="wake-card group flex items-start gap-4 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-5 hover:border-[var(--civora-green-accent)]"
            >
              <span
                style={{ transitionDelay: `${160 + index * 65}ms` }}
                className="wake-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--civora-bg-badge-border)] bg-[var(--civora-bg-badge)] text-[var(--civora-green-deep)] group-hover:bg-[var(--civora-green-deep)] group-hover:text-white"
              >
                <CategoryIcon category={cat.name} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold leading-[1.3] text-[var(--civora-ink-primary)]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-[var(--civora-ink-secondary)]">
                  {cat.shortDesc}
                </p>
                <span className="mt-2 inline-block text-[12px] font-medium text-[var(--civora-green-accent)]">
                  {cat.department} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Citizen–Management Bridge Callout */}
      <section
        ref={bridgeWake.ref}
        data-wake={bridgeWake.visible}
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-10 lg:pb-20"
      >
        <div
          style={{ transitionDelay: '60ms' }}
          className="wake-card flex flex-col justify-between gap-6 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-green-deep)] px-6 py-9 text-white sm:px-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-[540px]">
            <span className="wake-text inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#D3E0D6]">
              Citizen &amp; Management Access
            </span>
            <h2
              style={{ transitionDelay: '120ms' }}
              className="wake-text mt-3 text-[24px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[28px]"
            >
              Ready to Report an Area Issue or Manage City Operations?
            </h2>
            <p
              style={{ transitionDelay: '180ms' }}
              className="wake-text mt-2 text-[15px] leading-[1.55] text-white/80"
            >
              Residents can submit or track reports anytime, while municipal staff can switch to the
              Management Console to assign crews and reply directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/report"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[var(--civora-green-deep)] transition-colors hover:bg-[var(--civora-bg-canvas)]"
            >
              <span>Report an Issue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/get-started"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Open Portal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
