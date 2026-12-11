import { CivicReport, IssueStatus, ManagementUpdate } from '../data/civicReports';
import { supabase } from './client';
import {
  DbCivicReportRow,
  DbManagementUpdateRow,
  mapDbReportToUi,
  mapDbUpdateToUi,
} from './types';

/** Loads all civic reports and their nested management updates from Supabase. */
export async function fetchCivicReports(): Promise<CivicReport[] | null> {
  if (!supabase) return null;

  const [{ data: reportRows, error: reportErr }, { data: updateRows, error: updateErr }] =
    await Promise.all([
      supabase.from('civic_reports').select('*').order('created_at', { ascending: false }),
      supabase.from('management_updates').select('*').order('created_at', { ascending: true }),
    ]);

  if (reportErr || !reportRows) {
    console.error('Supabase fetch civic_reports error:', reportErr?.message);
    return null;
  }

  const updatesByReport = new Map<string, ManagementUpdate[]>();
  if (!updateErr && updateRows) {
    for (const row of updateRows as DbManagementUpdateRow[]) {
      const list = updatesByReport.get(row.report_id) ?? [];
      list.push(mapDbUpdateToUi(row));
      updatesByReport.set(row.report_id, list);
    }
  }

  return (reportRows as DbCivicReportRow[]).map((row) =>
    mapDbReportToUi(row, updatesByReport.get(row.id) ?? [])
  );
}

/** Inserts a newly submitted citizen report into `civic_reports`. */
export async function insertCivicReport(report: CivicReport): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase.from('civic_reports').insert({
    id: report.id,
    title: report.title,
    category: report.category,
    area: report.area,
    street: report.street,
    description: report.description,
    status: report.status,
    urgency: report.urgency,
    reported_by: report.reportedBy,
    upvotes: report.upvotes,
    assigned_team: report.assignedTeam,
    eta: report.eta ?? null,
  });

  if (error) {
    console.error('Supabase insert civic_reports error:', error.message);
  }
}

/** Persists an updated upvote counter for a civic report. */
export async function saveReportUpvotes(id: string, upvotes: number): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase.from('civic_reports').update({ upvotes }).eq('id', id);
  if (error) {
    console.error('Supabase update upvotes error:', error.message);
  }
}

/** Updates a civic report's triage status, assigned team, and ETA. */
export async function saveReportStatus(
  id: string,
  status: IssueStatus,
  assignedTeam: string,
  eta?: string
): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase
    .from('civic_reports')
    .update({
      status,
      assigned_team: assignedTeam,
      eta: eta ?? null,
    })
    .eq('id', id);

  if (error) {
    console.error('Supabase update report status error:', error.message);
  }
}

/** Inserts a management update reply and returns the mapped UI item on success. */
export async function insertManagementUpdate(
  reportId: string,
  author: string,
  role: string,
  message: string
): Promise<ManagementUpdate | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('management_updates')
    .insert({
      report_id: reportId,
      author,
      role,
      message,
    })
    .select()
    .single();

  if (error) {
    console.error('Supabase insert management_updates error:', error.message);
    return null;
  }

  return data ? mapDbUpdateToUi(data as DbManagementUpdateRow) : null;
}
