import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageSquareText, Plus, Search, ThumbsUp } from 'lucide-react';
import {
  CITY_AREAS,
  CivicReport,
  ISSUE_CATEGORIES,
  IssueCategory,
  IssueStatus,
  IssueUrgency,
} from '../data/civicReports';
import { useCivic } from '../context/CivicContext';
import { useSectionWake } from '../hooks/useSectionWake';
import { CategoryIcon } from '../components/CategoryIcon';
import { StatusBadge, UrgencyBadge } from '../components/StatusBadge';

const STATUS_FILTERS: ('All' | IssueStatus)[] = [
  'All',
  'Reported',
  'Acknowledged',
  'In Progress',
  'Resolved',
];

const RISK_CATEGORIES: { value: IssueUrgency; label: string }[] = [
  { value: 'Critical', label: 'Critical' },
  { value: 'High', label: 'High Risk' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

function TrackReportCard({
  report,
  upvoted,
  onToggleUpvote,
}: {
  report: CivicReport;
  upvoted: boolean;
  onToggleUpvote: (id: string) => void;
}) {
  const cardWake = useSectionWake<HTMLElement>();

  return (
    <article
      ref={cardWake.ref}
      data-wake={cardWake.visible}
      className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code rounded-md bg-[var(--civora-bg-surface)] px-2 py-0.5 text-[12px] font-medium text-[var(--civora-ink-muted)]">
              {report.id}
            </span>
            <StatusBadge status={report.status} />
            <UrgencyBadge urgency={report.urgency} />
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--civora-green-accent)]">
              <CategoryIcon category={report.category} className="h-3.5 w-3.5" />
              <span>{report.category}</span>
            </span>
          </div>

          <h2 className="wake-text text-[19px] font-semibold leading-[1.3] text-[var(--civora-ink-primary)]">
            {report.title}
          </h2>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[var(--civora-ink-muted)]">
            <span className="inline-flex items-center gap-1 font-medium text-[var(--civora-ink-primary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--civora-green-accent)]" aria-hidden="true" />
              {report.area}
            </span>
            <span>{report.street}</span>
            <span>Reported by {report.reportedBy} · {report.createdAt}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleUpvote(report.id)}
          aria-pressed={upvoted}
          className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
            upvoted
              ? 'border-[var(--civora-green-deep)] bg-[var(--civora-bg-badge)] text-[var(--civora-green-deep)]'
              : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)]'
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">{report.upvotes}</span>
          <span>{upvoted ? 'Confirmed' : 'Affected'}</span>
        </button>
      </div>

      <p
        style={{ transitionDelay: '60ms' }}
        className="wake-text mt-3 max-w-[var(--civora-measure-prose)] text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]"
      >
        {report.description}
      </p>

      {/* Management Assignment & Updates */}
      <div className="mt-5 border-t border-[var(--civora-line-subtle)] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <span className="text-[var(--civora-ink-muted)]">
            Assigned Team:{' '}
            <strong className="text-[var(--civora-ink-primary)]">{report.assignedTeam}</strong>
          </span>
          {report.eta && (
            <span className="font-mono-code text-[12px] text-[var(--civora-green-accent)]">
              ETA: {report.eta}
            </span>
          )}
        </div>

        {report.updates.length > 0 && (
          <div className="mt-3 space-y-2.5">
            {report.updates.map((upd, idx) => (
              <div
                key={upd.id}
                style={{ transitionDelay: `${90 + idx * 50}ms` }}
                className="wake-card rounded-xl border border-[var(--civora-bg-badge-border)] bg-[var(--civora-bg-surface)] px-4 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--civora-green-deep)]">
                    <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                    {upd.author} · {upd.role}
                  </span>
                  <span className="text-[var(--civora-ink-muted)]">{upd.timestamp}</span>
                </div>
                <p className="mt-1 text-[13px] leading-[1.55] text-[var(--civora-ink-secondary)]">
                  {upd.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function TrackPage() {
  const { reports, upvotedIds, toggleUpvote } = useCivic();
  const headerWake = useSectionWake<HTMLDivElement>();
  const areasWake = useSectionWake<HTMLElement>();
  const searchWake = useSectionWake<HTMLDivElement>();
  const listWake = useSectionWake<HTMLDivElement>();
  const [search, setSearch] = useState('');
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | IssueCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | IssueStatus>('All');
  const [selectedRisks, setSelectedRisks] = useState<IssueUrgency[]>([]);

  const toggleRisk = (risk: IssueUrgency) => {
    setSelectedRisks((prev) =>
      prev.includes(risk) ? prev.filter((item) => item !== risk) : [...prev, risk]
    );
  };

  // Area-wise problem breakdown counts
  const areaBreakdown = useMemo(() => {
    return CITY_AREAS.map((area) => {
      const inArea = reports.filter((r) => r.area === area);
      const activeCount = inArea.filter((r) => r.status !== 'Resolved').length;
      return {
        area,
        total: inArea.length,
        active: activeCount,
      };
    });
  }, [reports]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports.filter((r) => {
      if (selectedArea !== 'All' && r.area !== selectedArea) return false;
      if (selectedCategory !== 'All' && r.category !== selectedCategory) return false;
      if (selectedStatus !== 'All' && r.status !== selectedStatus) return false;
      if (selectedRisks.length > 0 && !selectedRisks.includes(r.urgency)) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q) ||
        r.street.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    });
  }, [reports, search, selectedArea, selectedCategory, selectedStatus, selectedRisks]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      {/* Header */}
      <div
        ref={headerWake.ref}
        data-wake={headerWake.visible}
        className="flex flex-col justify-between gap-4 border-b border-[var(--civora-line-subtle)] pb-6 sm:flex-row sm:items-end"
      >
        <div>
          <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
            Area Explorer &amp; Live Status
          </span>
          <h1
            style={{ transitionDelay: '60ms' }}
            className="wake-text mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[36px]"
          >
            Track Civic Reports by Area
          </h1>
          <p
            style={{ transitionDelay: '120ms' }}
            className="wake-text mt-2 max-w-[var(--civora-measure-prose)] text-[15px] leading-[1.55] text-[var(--civora-ink-secondary)]"
          >
            Inspect active neighborhood issues, confirm problems affecting your street, and read
            official responses from the city management team.
          </p>
        </div>

        <Link
          to="/report"
          style={{ transitionDelay: '150ms' }}
          className="wake-text inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[var(--civora-green-deep-hover)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Report</span>
        </Link>
      </div>

      {/* Area-Wise Problem Overview Cards */}
      <section
        ref={areasWake.ref}
        data-wake={areasWake.visible}
        aria-label="Area Problem Summary"
        className="mt-8"
      >
        <div className="flex items-center justify-between">
          <h2 className="wake-text text-[14px] font-semibold uppercase tracking-[0.1em] text-[var(--civora-ink-muted)]">
            City Areas ({CITY_AREAS.length})
          </h2>
          {selectedArea !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedArea('All')}
              className="text-[13px] font-medium text-[var(--civora-green-accent)] hover:underline"
            >
              Show All Areas
            </button>
          )}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areaBreakdown.map((item, index) => {
            const active = selectedArea === item.area;
            return (
              <button
                key={item.area}
                type="button"
                onClick={() => setSelectedArea(active ? 'All' : item.area)}
                aria-pressed={active}
                style={{ transitionDelay: `${80 + index * 45}ms` }}
                className={`wake-card flex items-center justify-between rounded-xl border px-4 py-3.5 text-left ${
                  active
                    ? 'border-[var(--civora-green-deep)] bg-[var(--civora-bg-badge)]/75'
                    : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] hover:border-[var(--civora-green-accent)]/60'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--civora-green-accent)]"
                    aria-hidden="true"
                  />
                  <span className="truncate text-[14px] font-semibold text-[var(--civora-ink-primary)]">
                    {item.area}
                  </span>
                </div>
                <span className="ml-3 shrink-0 rounded-full border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] px-2.5 py-1 text-[12px] font-medium tabular-nums text-[var(--civora-ink-secondary)]">
                  {item.active} active / {item.total} total
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Filter Controls */}
      <div
        ref={searchWake.ref}
        data-wake={searchWake.visible}
        className="wake-card mt-8 flex flex-col gap-4 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--civora-ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search reports by ID, area, street, or keyword"
              placeholder="Search ticket ID (CIV-2048), street, streetlight, electricity..."
              className="block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] pl-10 pr-4 text-[14px] text-[var(--civora-ink-primary)]"
            />
          </div>

          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as 'All' | IssueCategory)}
            className="block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px] text-[var(--civora-ink-primary)]"
          >
            <option value="All">All Categories</option>
            {ISSUE_CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--civora-line-subtle)] pt-3">
          <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
            Status:
          </span>
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              aria-pressed={selectedStatus === status}
              className={`min-h-[34px] rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                selectedStatus === status
                  ? 'border-[var(--civora-green-deep)] bg-[var(--civora-green-deep)] text-white'
                  : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Categorical Selection Bar Directly Above Review Section */}
      <div
        role="region"
        aria-label="Filter reviews by risk and issue category"
        className="mt-5 space-y-3 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] px-4 py-4 sm:px-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
              Risk:
            </span>
            {RISK_CATEGORIES.map((risk) => {
              const active = selectedRisks.includes(risk.value);
              return (
                <button
                  key={risk.value}
                  type="button"
                  onClick={() => toggleRisk(risk.value)}
                  aria-pressed={active}
                  className={`min-h-[34px] rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'border-[var(--civora-green-deep)] bg-[var(--civora-green-deep)] text-white'
                      : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)]'
                  }`}
                >
                  {risk.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-[12.5px] text-[var(--civora-ink-muted)]">
            <span className="tabular-nums">
              Showing {filtered.length} {filtered.length === 1 ? 'review' : 'reviews'}
            </span>
            {(selectedRisks.length > 0 || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedRisks([]);
                  setSelectedCategory('All');
                }}
                className="font-medium text-[var(--civora-green-accent)] hover:underline"
              >
                Show All
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--civora-line-subtle)] pt-3">
          <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--civora-ink-muted)]">
            Category:
          </span>
          {ISSUE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(active ? 'All' : cat.name)}
                aria-pressed={active}
                className={`min-h-[34px] rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'border-[var(--civora-green-deep)] bg-[var(--civora-green-deep)] text-white'
                    : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results List */}
      <div ref={listWake.ref} data-wake={listWake.visible} className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-10 text-center">
            <p className="text-[16px] font-semibold text-[var(--civora-ink-primary)]">
              No matching civic reports found
            </p>
            <p className="mt-1 text-[14px] text-[var(--civora-ink-secondary)]">
              Try clearing your area or status filters, or submit a new report.
            </p>
          </div>
        ) : (
          filtered.map((report) => (
            <TrackReportCard
              key={report.id}
              report={report}
              upvoted={upvotedIds.includes(report.id)}
              onToggleUpvote={toggleUpvote}
            />
          ))
        )}
      </div>
    </div>
  );
}
