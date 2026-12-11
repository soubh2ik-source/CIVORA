import {
  CivicReport,
  IssueCategory,
  IssueStatus,
  IssueUrgency,
  ManagementUpdate,
} from '../data/civicReports';

export interface DbCivicReportRow {
  id: string;
  title: string;
  category: IssueCategory;
  area: string;
  street: string;
  description: string;
  status: IssueStatus;
  urgency: IssueUrgency;
  reported_by: string;
  upvotes: number;
  assigned_team: string;
  eta: string | null;
  created_at: string;
}

export interface DbManagementUpdateRow {
  id: string;
  report_id: string;
  author: string;
  role: string;
  message: string;
  created_at: string;
}

export interface DbContactMessageInput {
  name: string;
  email: string;
  area: string;
  department: string;
  ticketId?: string;
  message: string;
}

/** Converts an ISO timestamp from Supabase into a compact relative label. */
export function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  if (Number.isNaN(diffMs) || diffMs < 60_000) return 'Just now';
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/** Maps a `management_updates` database row into the UI model. */
export function mapDbUpdateToUi(row: DbManagementUpdateRow): ManagementUpdate {
  return {
    id: row.id,
    author: row.author,
    role: row.role,
    message: row.message,
    timestamp: formatRelativeTime(row.created_at),
  };
}

/** Maps a `civic_reports` database row and its updates into the UI model. */
export function mapDbReportToUi(
  row: DbCivicReportRow,
  updates: ManagementUpdate[]
): CivicReport {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    area: row.area,
    street: row.street,
    description: row.description,
    status: row.status,
    urgency: row.urgency,
    reportedBy: row.reported_by,
    createdAt: formatRelativeTime(row.created_at),
    upvotes: row.upvotes,
    assignedTeam: row.assigned_team,
    eta: row.eta ?? undefined,
    updates,
  };
}
