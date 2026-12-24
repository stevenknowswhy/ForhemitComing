"use client";

import type { CheckSummary } from "../../types";

export function CheckTab({ summary }: { summary: CheckSummary | null }) {
  if (!summary) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
        2-Minute Check summary is not available yet (deploy Convex functions to
        enable <code>checkResponses:adminSummary</code>).
      </p>
    );
  }

  const breakdowns = [
    ["By role", summary.byRole],
    ["By industry", summary.byIndustry],
    ["Fail reasons", summary.byFailReason],
  ] as const;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total checks</p>
          <p className="mt-1 text-2xl font-semibold">{summary.total}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Passed screen</p>
          <p className="mt-1 text-2xl font-semibold">{summary.passCount}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Pass with a conversation</p>
          <p className="mt-1 text-2xl font-semibold">
            {summary.conversationCount}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Did not pass</p>
          <p className="mt-1 text-2xl font-semibold">{summary.failCount}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {breakdowns.map(([heading, map]) => (
          <div
            key={heading}
            className="rounded-lg border border-slate-200 bg-white p-4 text-xs"
          >
            <h2 className="font-semibold text-slate-900">{heading}</h2>
            <ul className="mt-2 space-y-1 text-slate-700">
              {Object.entries(map)
                .sort((a, b) => b[1] - a[1])
                .map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
