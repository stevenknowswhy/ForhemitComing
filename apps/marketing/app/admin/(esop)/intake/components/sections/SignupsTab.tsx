"use client";

import { formatIntakeDate } from "../../lib/formatters";
import type { CommPrefRow, EarlyAccessRow, NotifySignupRow } from "../../types";

interface SignupsTabProps {
  commPrefs: CommPrefRow[];
  earlyAccess: EarlyAccessRow[];
  notifySignups: NotifySignupRow[];
}

export function SignupsTab({
  commPrefs,
  earlyAccess,
  notifySignups,
}: SignupsTabProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Communication preferences ({commPrefs.length})
        </h2>
        {commPrefs.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">No records yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100 text-xs">
            {commPrefs.map((p) => (
              <li
                key={p._id}
                className="flex flex-wrap justify-between gap-2 py-2"
              >
                <span>
                  <strong>{p.email ?? p.phone ?? "—"}</strong>
                  {p.withdrawnChannels?.length
                    ? ` · Withdrawn: ${p.withdrawnChannels.join(", ")}`
                    : ` · Email:${p.marketingEmail ? "yes" : "no"} SMS:${p.marketingSms ? "yes" : "no"} Edu:${p.educational ? "yes" : "no"}`}
                </span>
                <span className="text-slate-500">
                  {formatIntakeDate(p.updatedAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Early access signups ({earlyAccess.length})
          </h2>
          <ul className="mt-2 divide-y divide-slate-100 text-xs">
            {earlyAccess.slice(0, 50).map((s) => (
              <li key={s._id} className="flex justify-between py-1.5">
                <span>{s.email}</span>
                <span className="text-slate-500">
                  {formatIntakeDate(s.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Coming-soon notify signups ({notifySignups.length})
          </h2>
          <ul className="mt-2 divide-y divide-slate-100 text-xs">
            {notifySignups.slice(0, 50).map((s) => (
              <li key={s._id} className="flex justify-between py-1.5">
                <span>{s.email}</span>
                <span className="text-slate-500">
                  {formatIntakeDate(s.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
