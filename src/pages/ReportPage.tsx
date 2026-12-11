import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Send } from 'lucide-react';
import {
  CITY_AREAS,
  CivicReport,
  ISSUE_CATEGORIES,
  IssueCategory,
  IssueUrgency,
} from '../data/civicReports';
import { useCivic } from '../context/CivicContext';
import { useSectionWake } from '../hooks/useSectionWake';
import { CategoryIcon } from '../components/CategoryIcon';

const URGENCY_OPTIONS: IssueUrgency[] = ['Low', 'Medium', 'High', 'Critical'];

export function ReportPage() {
  const [searchParams] = useSearchParams();
  const { addReport } = useCivic();
  const headerWake = useSectionWake<HTMLDivElement>();
  const formWake = useSectionWake<HTMLFormElement>();

  const initialCat = searchParams.get('category') as IssueCategory | null;
  const validInitialCat = ISSUE_CATEGORIES.some((c) => c.name === initialCat)
    ? (initialCat as IssueCategory)
    : 'Streetlights';

  const [category, setCategory] = useState<IssueCategory>(validInitialCat);
  const [area, setArea] = useState<string>(CITY_AREAS[0]);
  const [street, setStreet] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<IssueUrgency>('High');
  const [reportedBy, setReportedBy] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<CivicReport | null>(null);

  useEffect(() => {
    if (initialCat && ISSUE_CATEGORIES.some((c) => c.name === initialCat)) {
      setCategory(initialCat);
    }
  }, [initialCat]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 6) {
      next.title = 'Please enter a short summary (at least 6 characters).';
    }
    if (!street.trim()) {
      next.street = 'Specify the street, block, or nearest landmark.';
    }
    if (!description.trim() || description.trim().length < 15) {
      next.description = 'Describe what is happening (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const created = addReport({
      title,
      category,
      area,
      street,
      description,
      urgency,
      reportedBy,
    });
    setSubmitted(created);
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setTitle('');
    setStreet('');
    setDescription('');
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <div
          data-wake="true"
          className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-8 sm:p-10"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--civora-bg-badge)] text-[var(--civora-green-accent)]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="mt-5 block font-mono-code text-[13px] font-medium text-[var(--civora-green-accent)]">
            Ticket Created · {submitted.id}
          </span>
          <h1 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--civora-ink-primary)]">
            Your Report Has Been Sent to City Management
          </h1>
          <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.6] text-[var(--civora-ink-secondary)]">
            Your issue in <strong className="text-[var(--civora-ink-primary)]">{submitted.area}</strong>{' '}
            is now visible on the public tracker and queued for the municipal operations team.
          </p>

          <div className="mt-6 rounded-xl border border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] p-4 text-[14px]">
            <div className="font-semibold text-[var(--civora-ink-primary)]">{submitted.title}</div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[var(--civora-ink-muted)]">
              <span>Category: {submitted.category}</span>
              <span>Location: {submitted.street}</span>
              <span>Urgency: {submitted.urgency}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/track"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[var(--civora-green-deep-hover)]"
            >
              <span>Track Live Status</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--civora-line-hairline)] px-5 py-2.5 text-[14px] font-medium text-[var(--civora-ink-primary)] hover:bg-[var(--civora-bg-surface)]"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div
        ref={headerWake.ref}
        data-wake={headerWake.visible}
        className="border-b border-[var(--civora-line-subtle)] pb-6"
      >
        <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
          Citizen Issue Submission
        </span>
        <h1
          style={{ transitionDelay: '60ms' }}
          className="wake-text mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[36px]"
        >
          Report a Civic Problem in Your Area
        </h1>
        <p
          style={{ transitionDelay: '120ms' }}
          className="wake-text mt-2 max-w-[var(--civora-measure-prose)] text-[15px] leading-[1.55] text-[var(--civora-ink-secondary)]"
        >
          Whether streetlights are not working, electricity is arriving late, or roads need repair,
          submit exact location details so the right management crew can respond.
        </p>
      </div>

      <form
        ref={formWake.ref}
        data-wake={formWake.visible}
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3"
      >
        {/* Left 2 Columns: Form Fields */}
        <div className="space-y-6 lg:col-span-2">
          {/* Category Picker */}
          <fieldset>
            <legend className="text-[14px] font-semibold text-[var(--civora-ink-primary)]">
              1. Select Issue Category <span className="text-[var(--civora-status-urgent-text)]">*</span>
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ISSUE_CATEGORIES.map((item, index) => {
                const selected = category === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setCategory(item.name)}
                    aria-pressed={selected}
                    style={{ transitionDelay: `${index * 45}ms` }}
                    className={`wake-card flex items-center gap-3 rounded-xl border p-3.5 text-left ${
                      selected
                        ? 'border-[var(--civora-green-deep)] bg-[var(--civora-bg-badge)]/65'
                        : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] hover:border-[var(--civora-green-accent)]/50'
                    }`}
                  >
                    <span
                      style={{ transitionDelay: `${40 + index * 45}ms` }}
                      className={`wake-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        selected
                          ? 'bg-[var(--civora-green-deep)] text-white'
                          : 'bg-[var(--civora-bg-surface)] text-[var(--civora-green-accent)]'
                      }`}
                    >
                      <CategoryIcon category={item.name} className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-[var(--civora-ink-primary)]">
                        {item.name}
                      </div>
                      <div className="text-[12px] text-[var(--civora-ink-muted)]">
                        {item.department}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Area & Street */}
          <div
            style={{ transitionDelay: '160ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6 space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="report-area"
                  className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                >
                  2. Area / Ward <span className="text-[var(--civora-status-urgent-text)]">*</span>
                </label>
                <select
                  id="report-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px] text-[var(--civora-ink-primary)]"
                >
                  {CITY_AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-street"
                  className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                >
                  Street / Landmark <span className="text-[var(--civora-status-urgent-text)]">*</span>
                </label>
                <input
                  id="report-street"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="e.g., Elm Park Lane near Pole #14"
                  aria-describedby={errors.street ? 'street-error' : undefined}
                  className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px] text-[var(--civora-ink-primary)]"
                />
                {errors.street && (
                  <p id="street-error" className="mt-1.5 text-[12px] text-[var(--civora-status-urgent-text)]">
                    {errors.street}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="report-title"
                className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
              >
                3. Issue Headline <span className="text-[var(--civora-status-urgent-text)]">*</span>
              </label>
              <input
                id="report-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Streetlights out along main bus corridor"
                aria-describedby={errors.title ? 'title-error' : undefined}
                className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px] text-[var(--civora-ink-primary)]"
              />
              {errors.title && (
                <p id="title-error" className="mt-1.5 text-[12px] text-[var(--civora-status-urgent-text)]">
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="report-desc"
                className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
              >
                Detailed Description <span className="text-[var(--civora-status-urgent-text)]">*</span>
              </label>
              <textarea
                id="report-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share when the problem started, how many homes/poles are affected, and any safety risks."
                aria-describedby={errors.description ? 'desc-error' : undefined}
                className="mt-2 block w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-3.5 text-[14px] leading-[1.55] text-[var(--civora-ink-primary)]"
              />
              {errors.description && (
                <p id="desc-error" className="mt-1.5 text-[12px] text-[var(--civora-status-urgent-text)]">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]">
                  Urgency Level
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {URGENCY_OPTIONS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setUrgency(level)}
                      aria-pressed={urgency === level}
                      className={`min-h-[38px] rounded-full border px-3.5 text-[13px] font-medium transition-colors ${
                        urgency === level
                          ? 'border-[var(--civora-green-deep)] bg-[var(--civora-green-deep)] text-white'
                          : 'border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)] hover:border-[var(--civora-green-accent)]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="report-citizen"
                  className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                >
                  Your Name (Optional)
                </label>
                <input
                  id="report-citizen"
                  type="text"
                  value={reportedBy}
                  onChange={(e) => setReportedBy(e.target.value)}
                  placeholder="e.g., Rahul Verma"
                  className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px] text-[var(--civora-ink-primary)]"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[13px] text-[var(--civora-ink-muted)]">
              Reports appear immediately on the public Area Tracker and Management Console.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[var(--civora-green-deep-hover)]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Issue Report</span>
            </button>
          </div>
        </div>

        {/* Right Summary Sidebar */}
        <aside className="space-y-4">
          <div
            style={{ transitionDelay: '180ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-6"
          >
            <h2 className="text-[15px] font-semibold text-[var(--civora-ink-primary)]">
              Routing Summary
            </h2>
            <dl className="mt-4 space-y-3 border-t border-[var(--civora-line-subtle)] pt-4 text-[13px]">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--civora-ink-muted)]">Category</dt>
                <dd className="font-semibold text-[var(--civora-ink-primary)]">{category}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--civora-ink-muted)]">Department</dt>
                <dd className="text-right font-medium text-[var(--civora-green-accent)]">
                  {ISSUE_CATEGORIES.find((c) => c.name === category)?.department}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--civora-ink-muted)]">Area</dt>
                <dd className="inline-flex items-center gap-1 text-right font-medium text-[var(--civora-ink-primary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--civora-green-accent)]" aria-hidden="true" />
                  <span>{area}</span>
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--civora-ink-muted)]">Urgency</dt>
                <dd className="font-semibold text-[var(--civora-ink-primary)]">{urgency}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </form>
    </div>
  );
}
