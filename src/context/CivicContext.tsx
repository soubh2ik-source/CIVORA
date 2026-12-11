import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CivicReport,
  INITIAL_REPORTS,
  IssueCategory,
  IssueStatus,
  IssueUrgency,
} from '../data/civicReports';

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

export function CivicProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<CivicReport[]>(() => {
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

  useEffect(() => {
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

  const addReport = (input: NewReportInput): CivicReport => {
    const nextNum = 2049 + reports.length;
    const newReport: CivicReport = {
      id: `CIV-${nextNum}`,
      title: input.title.trim(),
      category: input.category,
      area: input.area,
      street: input.street.trim(),
      description: input.description.trim(),
      status: 'Reported',
      urgency: input.urgency,
      reportedBy: input.reportedBy.trim() || 'Civic Resident',
      createdAt: 'Just now',
      upvotes: 1,
      assignedTeam: 'Pending Triage',
      updates: [],
    };
    setReports((prev) => [newReport, ...prev]);
    return newReport;
  };

  const toggleUpvote = (id: string) => {
    const already = upvotedIds.includes(id);
    setUpvotedIds((prev) => (already ? prev.filter((item) => item !== id) : [...prev, id]));
    setReports((prev) =>
      prev.map((report) =>
        report.id === id
          ? { ...report, upvotes: Math.max(0, report.upvotes + (already ? -1 : 1)) }
          : report
      )
    );
  };

  const updateReportStatus = (
    id: string,
    status: IssueStatus,
    assignedTeam?: string,
    eta?: string
  ) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id
          ? {
              ...report,
              status,
              assignedTeam: assignedTeam !== undefined ? assignedTeam : report.assignedTeam,
              eta: eta !== undefined ? eta : report.eta,
            }
          : report
      )
    );
  };

  const addManagementReply = (
    id: string,
    author: string,
    roleLabel: string,
    message: string
  ) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setReports((prev) =>
      prev.map((report) =>
        report.id === id
          ? {
              ...report,
              updates: [
                ...report.updates,
                {
                  id: `u-${Date.now()}`,
                  author: author.trim() || 'City Operations',
                  role: roleLabel.trim() || 'Management Team',
                  message: trimmed,
                  timestamp: 'Just now',
                },
              ],
            }
          : report
      )
    );
  };

  const resetDemoData = () => {
    setReports(INITIAL_REPORTS);
    setUpvotedIds([]);
  };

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
    [reports, upvotedIds, role]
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
