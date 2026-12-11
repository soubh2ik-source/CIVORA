import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageSquarePlus,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { CITY_AREAS, IssueStatus } from '../data/civicReports';
import { useCivic } from '../context/CivicContext';
import { useSectionWake } from '../hooks/useSectionWake';
import { StatusBadge, UrgencyBadge } from '../components/StatusBadge';

const STATUS_OPTIONS: IssueStatus[] = ['Reported', 'Acknowledged', 'In Progress', 'Resolved'];

const CREW_OPTIONS = [
  'Pending Triage',
  'Lighting Crew B',
  'Grid Dispatch North',
  'Water Works Squad 2',
  'Public Works Crew A',
  'Sanitation Unit 4',
  'Safety Rapid Team',
];

export function DashboardPage() {
  const {
    reports,
    setRole,
    updateReportStatus,
    addManagementReply,
    resetDemoData,
  } = useCivic();

  const [areaFilter, setAreaFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [selectedId, setSelectedId] = useState<string>(reports[0]?.id ?? '');

  const [nextStatus, setNextStatus] = useState<IssueStatus>('In Progress');
  const [assignedTeam, setAssignedTeam] = useState<string>('Lighting Crew B');
  const [eta, setEta] = useState<string>('');
  const [replyAuthor, setReplyAuthor] = useState('A. Coordinator');
  const [replyMessage, setReplyMessage] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const headerWake = useSectionWake<HTMLDivElement>();
  const kpiWake = useSectionWake<HTMLDivElement>();
  const filtersWake = useSectionWake<HTMLDivElement>();
  const workspaceWake = useSectionWake<HTMLDivElement>();

  useEffect(() => {
    setRole('management');
  }, [setRole]);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      if (areaFilter !== 'All' && r.area !== areaFilter) return false;
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      return true;
    });
  }, [reports, areaFilter, statusFilter]);

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedId) ?? filteredReports[0] ?? reports[0],
    [reports, selectedId, filteredReports]
  );

  useEffect(() => {
    if (selectedReport) {
      setNextStatus(selectedReport.status);
      setAssignedTeam(selectedReport.assignedTeam);
      setEta(selectedReport.eta ?? '');
    }
  }, [selectedReport]);

  const metrics = useMemo(() => {
    const total = reports.length;
    const urgent = reports.filter(
      (r) => (r.urgency === 'Critical' || r.urgency === 'High') && r.status !== 'Resolved'
    ).length;
    const inProgress = reports.filter((r) => r.status === 'In Progress').length;
    const resolved = reports.filter((r) => r.status === 'Resolved').length;
    return { total, urgent, inProgress, resolved };
  }, [reports]);

  const handleSaveTicket = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;
    updateReportStatus(selectedReport.id, nextStatus, assignedTeam, eta.trim() || undefined);
    if (replyMessage.trim()) {
      addManagementReply(selectedReport.id, replyAuthor, 'City Management Team', replyMessage);
      setReplyMessage('');
    }
    setSavedNotice(`Updated ${selectedReport.id} (${nextStatus})`);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      {/* Top Bar */}
      <div
        ref={headerWake.ref}
        data-wake={headerWake.visible}
        className="flex flex-col justify-between gap-4 border-b border-[var(--civora-line-subtle)] pb-6 sm:flex-row sm:items-end"
      >
        <div>
          <span className="wake-text inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            City Management Operations
          </span>
          <h1
            style={{ transitionDelay: '60ms' }}
            className="wake-text mt-2 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[34px]"
          >
            CIVORA Management Dashboard
          </h1>
          <p
            style={{ transitionDelay: '120ms' }}
            className="wake-text mt-1.5 text-[14px] leading-[1.55] text-[var(--civora-ink-secondary)]"
          >
            Triage incoming citizen reports, monitor area hotspots, assign repair crews, and post
            direct status replies.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          style={{ transitionDelay: '140ms' }}
          className="wake-text inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] px-4 py-2 text-[13px] font-medium text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)] hover:text-[var(--civora-ink-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {/* KPI Metrics */}
      <div
        ref={kpiWake.ref}
        data-wake={kpiWake.visible}
        className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <div
          style={{ transitionDelay: '0ms' }}
          className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-5"
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
            Total Reports
          </div>
          <div className="mt-2 tabular-nums text-[28px] font-bold leading-none text-[var(--civora-ink-primary)]">
            {metrics.total}
          </div>
        </div>

        <div
          style={{ transitionDelay: '60ms' }}
          className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-5"
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-status-urgent-text)]">
            High / Critical Open
          </div>
          <div className="mt-2 tabular-nums text-[28px] font-bold leading-none text-[var(--civora-status-urgent-text)]">
            {metrics.urgent}
          </div>
        </div>

        <div
          style={{ transitionDelay: '120ms' }}
          className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-5"
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-status-progress-text)]">
            In Progress
          </div>
          <div className="mt-2 tabular-nums text-[28px] font-bold leading-none text-[var(--civora-status-progress-text)]">
            {metrics.inProgress}
          </div>
        </div>

        <div
          style={{ transitionDelay: '180ms' }}
          className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-5"
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-green-accent)]">
            Resolved
          </div>
          <div className="mt-2 tabular-nums text-[28px] font-bold leading-none text-[var(--civora-green-accent)]">
            {metrics.resolved}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div
        ref={filtersWake.ref}
        data-wake={filtersWake.visible}
        className="mt-7 flex flex-wrap items-center gap-3"
      >
        <select
          aria-label="Filter dashboard by area"
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value)}
          className="wake-text min-h-[40px] rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] px-3.5 text-[13px] font-medium text-[var(--civora-ink-primary)]"
        >
          <option value="All">All City Areas</option>
          {CITY_AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter dashboard by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | IssueStatus)}
          style={{ transitionDelay: '60ms' }}
          className="wake-text min-h-[40px] rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] px-3.5 text-[13px] font-medium text-[var(--civora-ink-primary)]"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        {savedNotice && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--civora-bg-badge-border)] bg-[var(--civora-bg-badge)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--civora-green-deep)]"
          >
            <CheckCircle2 className="h-4 w-4 text-[var(--civora-green-accent)]" aria-hidden="true" />
            {savedNotice}
          </span>
        )}
      </div>

      {/* Main Split: Triage Table (left) + Selected Report Inspector (right) */}
      <div
        ref={workspaceWake.ref}
        data-wake={workspaceWake.visible}
        className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        {/* Queue Table */}
        <div
          style={{ transitionDelay: '60ms' }}
          className="wake-card overflow-hidden rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] lg:col-span-7"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.4]">
              <thead>
                <tr className="border-b border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
                  <th className="px-4 py-3">Ticket</th>
                  <th className="px-4 py-3">Issue &amp; Area</th>
                  <th className="px-4 py-3">Urgency</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--civora-line-subtle)]">
                {filteredReports.map((report) => {
                  const isSelected = selectedReport?.id === report.id;
                  return (
                    <tr
                      key={report.id}
                      onClick={() => setSelectedId(report.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[var(--civora-bg-badge)]/45'
                          : 'hover:bg-[var(--civora-bg-surface)]'
                      }`}
                    >
                      <td className="px-4 py-3.5 align-top">
                        <span className="font-mono-code text-[12px] font-medium text-[var(--civora-ink-primary)]">
                          {report.id}
                        </span>
                        <div className="mt-0.5 text-[11.5px] text-[var(--civora-ink-muted)]">
                          {report.createdAt}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-semibold text-[var(--civora-ink-primary)]">
                          {report.title}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1 text-[12px] text-[var(--civora-ink-muted)]">
                          <MapPin className="h-3 w-3 text-[var(--civora-green-accent)]" aria-hidden="true" />
                          <span>{report.area}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <UrgencyBadge urgency={report.urgency} />
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <StatusBadge status={report.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Action Panel */}
        <div className="lg:col-span-5">
          {selectedReport ? (
            <form
              onSubmit={handleSaveTicket}
              style={{ transitionDelay: '140ms' }}
              className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[var(--civora-line-subtle)] pb-4">
                <div>
                  <span className="font-mono-code text-[12px] font-medium text-[var(--civora-green-accent)]">
                    {selectedReport.id} · {selectedReport.category}
                  </span>
                  <h2 className="mt-1 text-[18px] font-bold leading-[1.3] text-[var(--civora-ink-primary)]">
                    {selectedReport.title}
                  </h2>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-[13px] text-[var(--civora-ink-secondary)]">
                <p>
                  <strong className="text-[var(--civora-ink-primary)]">Area:</strong>{' '}
                  {selectedReport.area} ({selectedReport.street})
                </p>
                <p className="leading-[1.55]">{selectedReport.description}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--civora-line-subtle)] pt-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dash-status"
                    className="block text-[13px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Update Status
                  </label>
                  <select
                    id="dash-status"
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value as IssueStatus)}
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[13.5px]"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dash-team"
                    className="block text-[13px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Assign Field Crew
                  </label>
                  <select
                    id="dash-team"
                    value={assignedTeam}
                    onChange={(e) => setAssignedTeam(e.target.value)}
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[13.5px]"
                  >
                    {CREW_OPTIONS.map((crew) => (
                      <option key={crew} value={crew}>
                        {crew}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dash-eta"
                    className="block text-[13px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Estimated Resolution ETA
                  </label>
                  <input
                    id="dash-eta"
                    type="text"
                    value={eta}
                    onChange={(e) => setEta(e.target.value)}
                    placeholder="e.g., Today, 7:30 PM"
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[13.5px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dash-author"
                    className="block text-[13px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Officer / Responder Name
                  </label>
                  <input
                    id="dash-author"
                    type="text"
                    value={replyAuthor}
                    onChange={(e) => setReplyAuthor(e.target.value)}
                    className="mt-1.5 block min-h-[42px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[13.5px]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="dash-reply"
                  className="block text-[13px] font-semibold text-[var(--civora-ink-primary)]"
                >
                  Official Reply to Citizens (Published on Area Tracker)
                </label>
                <textarea
                  id="dash-reply"
                  rows={3}
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Share crew dispatch status, power restoration schedule, or resolution confirmation..."
                  className="mt-1.5 block w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-3 text-[13.5px] leading-[1.5]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[var(--civora-green-deep-hover)]"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>Save Status &amp; Publish Update</span>
              </button>

              {selectedReport.updates.length > 0 && (
                <div className="mt-5 border-t border-[var(--civora-line-subtle)] pt-4">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
                    Published Updates ({selectedReport.updates.length})
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {selectedReport.updates.map((upd) => (
                      <div
                        key={upd.id}
                        className="rounded-lg border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] p-3 text-[12.5px]"
                      >
                        <div className="flex justify-between font-semibold text-[var(--civora-ink-primary)]">
                          <span>{upd.author}</span>
                          <span className="text-[var(--civora-ink-muted)]">{upd.timestamp}</span>
                        </div>
                        <p className="mt-1 text-[var(--civora-ink-secondary)]">{upd.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div className="rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-8 text-center text-[14px] text-[var(--civora-ink-muted)]">
              Select a report from the queue to triage and reply.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
