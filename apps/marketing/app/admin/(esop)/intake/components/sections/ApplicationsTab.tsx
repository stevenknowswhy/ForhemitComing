"use client";

import { JOB_STATUS_OPTIONS } from "../../constants";
import { formatIntakeDate } from "../../lib/formatters";
import type { JobApplicationRow, JobApplicationStatus } from "../../types";

interface ApplicationsTabProps {
  applications: JobApplicationRow[];
  isPending: boolean;
  onUpdateStatus: (id: string, status: JobApplicationStatus) => void;
}

export function ApplicationsTab({
  applications,
  isPending,
  onUpdateStatus,
}: ApplicationsTabProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
          <tr>
            <th className="p-3">Applicant</th>
            <th className="p-3">Position</th>
            <th className="p-3">Contact</th>
            <th className="p-3">Resume</th>
            <th className="p-3">Status</th>
            <th className="p-3">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan={6} className="p-4 text-slate-500">
                No job applications yet.
              </td>
            </tr>
          ) : (
            applications.map((a) => (
              <tr key={a._id} className="border-b border-slate-100">
                <td className="p-3 font-medium text-slate-900">
                  {a.firstName} {a.lastName}
                </td>
                <td className="p-3">
                  {a.position}
                  {a.otherPosition ? ` (${a.otherPosition})` : ""}
                </td>
                <td className="p-3">
                  {a.email} · {a.phone}
                </td>
                <td className="p-3">
                  {a.resumeUrl ? (
                    <a
                      href={a.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      View
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="p-3">
                  <select
                    aria-label={`Application status for ${a.firstName} ${a.lastName}`}
                    value={a.status ?? "new"}
                    disabled={isPending}
                    onChange={(e) =>
                      onUpdateStatus(
                        a._id,
                        e.target.value as JobApplicationStatus
                      )
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                  >
                    {JOB_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-slate-600">
                  {formatIntakeDate(a.createdAt)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
