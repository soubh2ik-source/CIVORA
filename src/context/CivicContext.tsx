import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CivicReport,
  INITIAL_REPORTS,
  IssueCategory,
  IssueStatus,
  IssueUrgency,
} from '../data/civicReports';
import {
  fetchCivicReports,
  insertCivicReport,
  insertManagementUpdate,
  saveReportStatus,
  saveReportUpvotes,
  supabase,
} from '../supabase';

interface NewReportInput {
  title: string;
  category: IssueCategory;
  area: string;
  street: string;
  description: string;
  urgency: IssueUrgency;
  reportedBy: string;
}

interface CivicContextValue {
  reports: CivicReport[];
  upvotedIds: string[];
  role: 'citizen' | 'management';
  setRole: (role: 'citizen' | 'management') => void;
  addReport: (input: NewReportInput) => CivicReport;
  toggleUpvote: (id: string) => void;
  updateReportStatus: (
    id: string,
    status: IssueStatus,
    assignedTeam?: string,
    eta?: string
  ) => void;
  addManagementReply: (id: string, author: string, roleLabel: string, message: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'civora_reports_v1';
const UPVOTE_KEY = 'civora_upvotes_v1';
const ROLE_KEY = 'civora_role_v1';

const CivicContext = createContext<CivicContextValue | null>(null);

function computeNextTicketId(reports: CivicReport[]): string {
  const maxNum = reports.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? Number(match[1]) : 0;
    return num > max ? num : max;
  }, 2048);
  return `CIV-${maxNum + 1}`;
}

export function CivicProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<CivicReport[]>(() => {
    if (supabase) return INITIAL_REPORTS;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial seed data
    }
    return INITIAL_REPORTS;
  });

  const [upvotedIds, setUpvotedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(UPVOTE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [role, setRole] = useState<'citizen' | 'management'>(() => {
    try {
      const saved = localStorage.getItem(ROLE_KEY);
      return saved === 'management' ? 'management' : 'citizen';
    } catch {
      return 'citizen';
    }
  });

  const fetchReportsFromSupabase = useCallback(async () => {
    const mapped = await fetchCivicReports();
    if (mapped && mapped.length > 0) {
      setReports(mapped);
    }
  }, []);

  useEffect(() => {
    void fetchReportsFromSupabase();
  }, [fetchReportsFromSupabase]);

  useEffect(() => {
    if (supabase) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage quota errors
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(UPVOTE_KEY, JSON.stringify(upvotedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [upvotedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ROLE_KEY, role);
    } catch {
      // Ignore storage quota errors
    }
  }, [role]);

  const addReport = useCallback(
    (input: NewReportInput): CivicReport => {
      const id = computeNextTicketId(reports);
      const reportedBy = input.reportedBy.trim() || 'Civic Resident';
      const newReport: CivicReport = {
        id,
        title: input.title.trim(),
        category: input.category,
        area: input.area,
        street: input.street.trim(),
        description: input.description.trim(),
        status: 'Reported',
        urgency: input.urgency,
        reportedBy,
        createdAt: 'Just now',
        upvotes: 1,
        assignedTeam: 'Pending Triage',
        updates: [],
      };

      setReports((prev) => [newReport, ...prev]);
      void insertCivicReport(newReport);

      return newReport;
    },
    [reports]
  );

  const toggleUpvote = useCallback(
    (id: string) => {
      const already = upvotedIds.includes(id);
      const target = reports.find((r) => r.id === id);
      const nextUpvotes = Math.max(0, (target?.upvotes ?? 1) + (already ? -1 : 1));

      setUpvotedIds((prev) => (already ? prev.filter((item) => item !== id) : [...prev, id]));
      setReports((prev) =>
        prev.map((report) =>
          report.id === id ? { ...report, upvotes: nextUpvotes } : report
        )
      );

      void saveReportUpvotes(id, nextUpvotes);
    },
    [reports, upvotedIds]
  );

  const updateReportStatus = useCallback(
    (id: string, status: IssueStatus, assignedTeam?: string, eta?: string) => {
      const existing = reports.find((r) => r.id === id);
      const nextTeam = assignedTeam !== undefined ? assignedTeam : existing?.assignedTeam ?? 'Pending Triage';
      const nextEta = eta !== undefined ? eta : existing?.eta;

      setReports((prev) =>
        prev.map((report) =>
          report.id === id
            ? {
                ...report,
                status,
                assignedTeam: nextTeam,
                eta: nextEta,
              }
            : report
        )
      );

      void saveReportStatus(id, status, nextTeam, nextEta);
    },
    [reports]
  );

  const addManagementReply = useCallback(
    (id: string, author: string, roleLabel: string, message: string) => {
      const trimmed = message.trim();
      if (!trimmed) return;
      const cleanAuthor = author.trim() || 'City Operations';
      const cleanRole = roleLabel.trim() || 'Management Team';
      const tempId = `u-${Date.now()}`;

      setReports((prev) =>
        prev.map((report) =>
          report.id === id
            ? {
                ...report,
                updates: [
                  ...report.updates,
                  {
                    id: tempId,
                    author: cleanAuthor,
                    role: cleanRole,
                    message: trimmed,
                    timestamp: 'Just now',
                  },
                ],
              }
            : report
        )
      );

      void insertManagementUpdate(id, cleanAuthor, cleanRole, trimmed).then((saved) => {
        if (!saved) return;
        setReports((prev) =>
          prev.map((report) =>
            report.id === id
              ? {
                  ...report,
                  updates: report.updates.map((u) => (u.id === tempId ? saved : u)),
                }
              : report
          )
        );
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    if (supabase) {
      void fetchReportsFromSupabase();
      return;
    }
    setReports(INITIAL_REPORTS);
    setUpvotedIds([]);
  }, [fetchReportsFromSupabase]);

  const value = useMemo<CivicContextValue>(
    () => ({
      reports,
      upvotedIds,
      role,
      setRole,
      addReport,
      toggleUpvote,
      updateReportStatus,
      addManagementReply,
      resetDemoData,
    }),
    [
      reports,
      upvotedIds,
      role,
      addReport,
      toggleUpvote,
      updateReportStatus,
      addManagementReply,
      resetDemoData,
    ]
  );

  return <CivicContext.Provider value={value}>{children}</CivicContext.Provider>;
}

export function useCivic() {
  const ctx = useContext(CivicContext);
  if (!ctx) {
    throw new Error('useCivic must be used inside CivicProvider');
  }
  return ctx;
}
