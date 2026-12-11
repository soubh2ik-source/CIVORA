import { AlertTriangle, CheckCircle2, Clock, Eye } from 'lucide-react';
import { IssueStatus, IssueUrgency } from '../data/civicReports';

export function StatusBadge({ status }: { status: IssueStatus }) {
  const styles: Record<IssueStatus, string> = {
    Reported:
      'bg-[var(--civora-status-reported-bg)] text-[var(--civora-status-reported-text)] border-[#E5DEC8]',
    Acknowledged:
      'bg-[var(--civora-status-progress-bg)] text-[var(--civora-status-progress-text)] border-[#CFDDE9]',
    'In Progress':
      'bg-[var(--civora-status-progress-bg)] text-[var(--civora-status-progress-text)] border-[#CFDDE9]',
    Resolved:
      'bg-[var(--civora-status-resolved-bg)] text-[var(--civora-status-resolved-text)] border-[var(--civora-bg-badge-border)]',
  };

  const Icon =
    status === 'Resolved'
      ? CheckCircle2
      : status === 'Acknowledged'
      ? Eye
      : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium leading-none ${styles[status]}`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: IssueUrgency }) {
  const isHigh = urgency === 'Critical' || urgency === 'High';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[12px] font-medium leading-none ${
        isHigh
          ? 'border-[#EBCAC6] bg-[var(--civora-status-urgent-bg)] text-[var(--civora-status-urgent-text)]'
          : 'border-[var(--civora-line-subtle)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-secondary)]'
      }`}
    >
      {isHigh && <AlertTriangle className="h-3 w-3" aria-hidden="true" />}
      <span>{urgency}</span>
    </span>
  );
}
