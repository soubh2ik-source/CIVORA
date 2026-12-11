import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { useSectionWake } from '../hooks/useSectionWake';

export function GetStartedPage() {
  const navigate = useNavigate();
  const { role, setRole } = useCivic();
  const pageWake = useSectionWake<HTMLDivElement>();

  const enterCitizen = () => {
    setRole('citizen');
    navigate('/report');
  };

  const enterManagement = () => {
    setRole('management');
    navigate('/dashboard');
  };

  return (
    <div
      ref={pageWake.ref}
      data-wake={pageWake.visible}
      className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      <div className="max-w-2xl">
        <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
          Role Selection Portal
        </span>
        <h1
          style={{ transitionDelay: '60ms' }}
          className="wake-text mt-2 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[38px]"
        >
          Choose How You Use CIVORA
        </h1>
        <p
          style={{ transitionDelay: '120ms' }}
          className="wake-text mt-2 text-[15px] leading-[1.6] text-[var(--civora-ink-secondary)]"
        >
          Switch seamlessly between the Resident experience and the City Management Team console.
          Your active portal mode:{' '}
          <strong className="capitalize text-[var(--civora-green-deep)]">{role}</strong>.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Citizen Card */}
        <div
          style={{ transitionDelay: '140ms' }}
          className="wake-card flex flex-col justify-between rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-7"
        >
          <div>
            <span className="wake-icon inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--civora-bg-badge)] text-[var(--civora-green-deep)]">
              <UserCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-[22px] font-bold text-[var(--civora-ink-primary)]">
              City Resident / Citizen
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              Report problems in your area—such as broken streetlights or delayed electricity—track
              repair timelines, and confirm active neighborhood issues.
            </p>
            <ul className="mt-5 space-y-2 border-t border-[var(--civora-line-subtle)] pt-4 text-[13px] text-[var(--civora-ink-secondary)]">
              <li>• Submit geo-located civic reports</li>
              <li>• Filter live problems by neighborhood or ward</li>
              <li>• Receive official updates from city teams</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={enterCitizen}
            className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--civora-green-deep-hover)]"
          >
            <span>Continue as Citizen</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Management Team Card */}
        <div
          style={{ transitionDelay: '210ms' }}
          className="wake-card flex flex-col justify-between rounded-[var(--civora-radius-card)] border border-[var(--civora-green-accent)]/40 bg-[var(--civora-bg-white)] p-7"
        >
          <div>
            <span
              style={{ transitionDelay: '250ms' }}
              className="wake-icon inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--civora-green-deep)] text-white"
            >
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-[22px] font-bold text-[var(--civora-ink-primary)]">
              City Management Team
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              Access the operations console to monitor area hotspots, assign repair crews, update
              ticket statuses, and send official replies back to residents.
            </p>
            <ul className="mt-5 space-y-2 border-t border-[var(--civora-line-subtle)] pt-4 text-[13px] text-[var(--civora-ink-secondary)]">
              <li>• Area-wise problem density &amp; triage queue</li>
              <li>• Assign field teams and repair ETAs</li>
              <li>• Publish direct updates to public citizen tickets</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={enterManagement}
            className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[var(--civora-green-deep)] bg-[var(--civora-bg-badge)] px-5 py-3 text-[14px] font-semibold text-[var(--civora-green-deep)] transition-colors hover:bg-[var(--civora-green-deep)] hover:text-white"
          >
            <span>Open Management Dashboard</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
