import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { CITY_AREAS, ISSUE_CATEGORIES } from '../data/civicReports';
import { siteConfig } from '../config/siteConfig';
import { submitContactMessage } from '../supabase';
import { useSectionWake } from '../hooks/useSectionWake';

export function ContactPage() {
  const headerWake = useSectionWake<HTMLDivElement>();
  const contentWake = useSectionWake<HTMLDivElement>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState<string>(CITY_AREAS[0]);
  const [department, setDepartment] = useState(ISSUE_CATEGORIES[0].department);
  const [ticketId, setTicketId] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitError(null);
    setSubmitting(true);

    const result = await submitContactMessage({
      name,
      email,
      area,
      department,
      ticketId,
      message,
    });
    if (!result.ok) {
      setSubmitting(false);
      setSubmitError('Unable to send message right now. Please try again.');
      return;
    }

    setSubmitting(false);
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div
        ref={headerWake.ref}
        data-wake={headerWake.visible}
        className="border-b border-[var(--civora-line-subtle)] pb-6"
      >
        <span className="wake-text inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--civora-green-accent)]">
          Citizen–Management Helpdesk
        </span>
        <h1
          style={{ transitionDelay: '60ms' }}
          className="wake-text mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--civora-ink-primary)] sm:text-[36px]"
        >
          Contact the City Management Team
        </h1>
        <p
          style={{ transitionDelay: '120ms' }}
          className="wake-text mt-2 max-w-[var(--civora-measure-prose)] text-[15px] leading-[1.55] text-[var(--civora-ink-secondary)]"
        >
          Reach out directly to follow up on an existing ticket, escalate prolonged outages in your
          area, or coordinate with a municipal department.
        </p>
      </div>

      <div
        ref={contentWake.ref}
        data-wake={contentWake.visible}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3"
      >
        {/* Direct Contact Form */}
        <div className="lg:col-span-2">
          {sent ? (
            <div className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--civora-bg-badge)] text-[var(--civora-green-accent)]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-[22px] font-bold text-[var(--civora-ink-primary)]">
                Message Routed to {department}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--civora-ink-secondary)]">
                Thank you, {name}. The coordinator for <strong>{area}</strong> has received your
                inquiry and will respond to <span className="font-mono-code">{email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                  setTicketId('');
                }}
                className="mt-6 rounded-full border border-[var(--civora-line-hairline)] px-5 py-2.5 text-[14px] font-medium text-[var(--civora-ink-primary)] hover:bg-[var(--civora-bg-surface)]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="wake-card space-y-5 rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Full Name <span className="text-[var(--civora-status-urgent-text)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Email Address <span className="text-[var(--civora-status-urgent-text)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="contact-area"
                    className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Area / Ward
                  </label>
                  <select
                    id="contact-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[14px]"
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
                    htmlFor="contact-dept"
                    className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Department
                  </label>
                  <select
                    id="contact-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3 text-[14px]"
                  >
                    {ISSUE_CATEGORIES.map((c) => (
                      <option key={c.department} value={c.department}>
                        {c.department}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-ticket"
                    className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                  >
                    Ticket ID (Optional)
                  </label>
                  <input
                    id="contact-ticket"
                    type="text"
                    value={ticketId}
                    onChange={(e) => setTicketId(e.target.value)}
                    placeholder="e.g. CIV-2048"
                    className="font-mono-code mt-2 block min-h-[44px] w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] px-3.5 text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block text-[14px] font-semibold text-[var(--civora-ink-primary)]"
                >
                  Message for Management Team{' '}
                  <span className="text-[var(--civora-status-urgent-text)]">*</span>
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your follow-up question or urgent area issue..."
                  className="mt-2 block w-full rounded-lg border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-3.5 text-[14px] leading-[1.55]"
                />
              </div>

              {submitError && (
                <p role="alert" className="text-[13px] text-[var(--civora-status-urgent-text)]">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-6 py-3 text-[14px] font-medium text-white hover:bg-[var(--civora-green-deep-hover)] disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send to Management'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Direct Directory */}
        <aside className="space-y-4">
          <div
            style={{ transitionDelay: '80ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-white)] p-6"
          >
            <h2 className="text-[16px] font-semibold text-[var(--civora-ink-primary)]">
              24/7 Civic Helpline
            </h2>
            <div className="mt-4 space-y-3 text-[14px]">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[var(--civora-green-accent)]" aria-hidden="true" />
                <span className="font-mono-code font-medium text-[var(--civora-ink-primary)]">
                  {siteConfig.brand.helpline}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[var(--civora-green-accent)]" aria-hidden="true" />
                <span className="font-mono-code text-[var(--civora-ink-secondary)]">
                  {siteConfig.brand.email}
                </span>
              </div>
            </div>
          </div>

          <div
            style={{ transitionDelay: '150ms' }}
            className="wake-card rounded-[var(--civora-radius-card)] border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] p-6"
          >
            <h2 className="text-[15px] font-semibold text-[var(--civora-ink-primary)]">
              Department Desks
            </h2>
            <ul className="mt-3 divide-y divide-[var(--civora-line-subtle)] text-[13px]">
              {ISSUE_CATEGORIES.map((c) => (
                <li key={c.name} className="py-2.5">
                  <div className="font-semibold text-[var(--civora-ink-primary)]">
                    {c.department}
                  </div>
                  <div className="text-[var(--civora-ink-muted)]">{c.name}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
