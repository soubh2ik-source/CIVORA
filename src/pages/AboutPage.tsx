import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { useSectionWake } from '../hooks/useSectionWake';

const SLA_ROWS = [
  {
    type: 'Public Safety & Exposed Wiring',
    ackWindow: 'Within 1 hour',
    resolutionTarget: '4–12 hours',
    team: 'Safety Rapid Team',
  },
  {
    type: 'Electricity & Feeder Delays',
    ackWindow: 'Within 2 hours',
    resolutionTarget: 'Same day schedule update / repair',
    team: 'Grid & Power Operations',
  },
  {
    type: 'Streetlights Not Working',
    ackWindow: 'Within 6 hours',
    resolutionTarget: '24–48 hours',
    team: 'Municipal Lighting Dept.',
  },
  {
    type: 'Water Supply & Pipeline Leaks',
    ackWindow: 'Within 4 hours',
    resolutionTarget: '12–36 hours',
    team: 'Water Works Division',
  },
  {
    type: 'Roads, Potholes & Sanitation',
    ackWindow: 'Within 12 hours',
    resolutionTarget: '2–5 days',
    team: 'Public Works & Sanitation',
  },
];

export function AboutPage() {
  const heroWake = useSectionWake<HTMLDivElement>();
  const slaWake = useSectionWake<HTMLElement>();
  const ctaWake = useSectionWake<HTMLDivElement>();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div
        ref={heroWake.ref}
        data-wake={heroWake.visible}
      >
        <div className="max-w-3xl border-b border-[var(--civora-line-subtle)] pb-8">
          <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
            About CIVORA
          </span>
          <h1
            style={{ transitionDelay: '60ms' }}
            className="wake-text mt-2 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[40px]"
          >
            Direct Civic Accountability Between Residents and Management
          </h1>
          <p
            style={{ transitionDelay: '120ms' }}
            className="wake-text mt-4 max-w-[var(--civora-measure-prose)] text-[16px] leading-[1.6] text-[var(--civora-ink-secondary)]"
          >
            CIVORA was designed around a straightforward idea: when streetlights fail or electricity
            arrives late in a neighborhood, residents should have a direct, transparent line to the
            municipal management team—and everyone in that area should be able to see progress.
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            style={{ transitionDelay: '120ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
          >
            <Building2 className="wake-icon h-6 w-6 text-[var(--civora-green-accent)]" aria-hidden="true" />
            <h2 className="mt-4 text-[18px] font-semibold text-[var(--civora-ink-primary)]">
              Area-First Grouping
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              Every ticket is tied to a specific ward and street, helping city teams spot recurring
              grid, lighting, and water bottlenecks across neighborhoods.
            </p>
          </div>

          <div
            style={{ transitionDelay: '190ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
          >
            <Clock className="wake-icon h-6 w-6 text-[var(--civora-green-accent)]" aria-hidden="true" />
            <h2 className="mt-4 text-[18px] font-semibold text-[var(--civora-ink-primary)]">
              Clear Response Targets
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              Instead of black-box complaint forms, every status change and crew assignment is logged
              with timestamps and estimated repair windows.
            </p>
          </div>

          <div
            style={{ transitionDelay: '260ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
          >
            <ShieldCheck className="wake-icon h-6 w-6 text-[var(--civora-green-accent)]" aria-hidden="true" />
            <h2 className="mt-4 text-[18px] font-semibold text-[var(--civora-ink-primary)]">
              Verified Closure
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              Management teams post official repair notes when closing a ticket so residents know
              precisely what was fixed.
            </p>
          </div>
        </div>
      </div>

      {/* SLA Table */}
      <section ref={slaWake.ref} data-wake={slaWake.visible} className="mt-14">
        <h2 className="wake-text text-[22px] font-bold tracking-[-0.01em] text-[var(--civora-ink-primary)]">
          Municipal Response Benchmarks
        </h2>
        <p
          style={{ transitionDelay: '60ms' }}
          className="wake-text mt-1 text-[14px] text-[var(--civora-ink-secondary)]"
        >
          Target acknowledgement and resolution timelines shared across supported municipalities.
        </p>

        <div
          style={{ transitionDelay: '120ms' }}
          className="wake-card mt-5 overflow-x-auto rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)]"
        >
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
                <th className="px-5 py-3.5">Issue Type</th>
                <th className="px-5 py-3.5">Acknowledgement</th>
                <th className="px-5 py-3.5">Target Resolution</th>
                <th className="px-5 py-3.5">Assigned Division</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--civora-line-subtle)]">
              {SLA_ROWS.map((row) => (
                <tr key={row.type}>
                  <td className="px-5 py-4 font-semibold text-[var(--civora-ink-primary)]">
                    {row.type}
                  </td>
                  <td className="tabular-nums px-5 py-4 text-[var(--civora-ink-secondary)]">
                    {row.ackWindow}
                  </td>
                  <td className="tabular-nums px-5 py-4 text-[var(--civora-green-accent)] font-medium">
                    {row.resolutionTarget}
                  </td>
                  <td className="px-5 py-4 text-[var(--civora-ink-secondary)]">{row.team}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div
        ref={ctaWake.ref}
        data-wake={ctaWake.visible}
        className="wake-card mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-6"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-[var(--civora-green-accent)]" aria-hidden="true" />
          <span className="text-[15px] font-medium text-[var(--civora-ink-primary)]">
            Want to see live reports or test the management workflow?
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/track"
            className="rounded-full border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] px-5 py-2.5 text-[14px] font-medium text-[var(--civora-ink-primary)] hover:border-[var(--civora-green-accent)]"
          >
            View Area Tracker
          </Link>
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[var(--civora-green-deep-hover)]"
          >
            <span>Open Portal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
