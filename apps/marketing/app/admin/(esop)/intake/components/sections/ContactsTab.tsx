"use client";

import { useState } from "react";
import {
  CONTACT_FILTER_OPTIONS,
  CONTACT_STATUS_OPTIONS,
} from "../../constants";
import { formatIntakeDate } from "../../lib/formatters";
import type { ContactRow, ContactStatus } from "../../types";

interface ContactsTabProps {
  contacts: ContactRow[];
  isPending: boolean;
  onUpdateStatus: (id: string, status: ContactStatus) => void;
  onAddNote: (id: string, text: string, onSuccess: () => void) => void;
}

export function ContactsTab({
  contacts,
  isPending,
  onUpdateStatus,
  onAddNote,
}: ContactsTabProps) {
  const [filter, setFilter] = useState<"all" | ContactStatus>("all");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const visible =
    filter === "all"
      ? contacts
      : contacts.filter((c) => (c.status ?? "new") === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500">Filter status:</span>
        {CONTACT_FILTER_OPTIONS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`rounded px-2.5 py-1 ${
              filter === st
                ? "bg-slate-800 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
          No contact submissions match this filter.
        </p>
      ) : (
        <div className="space-y-3">
          {visible.map((c) => (
            <article
              key={c._id}
              className="space-y-2 rounded-lg border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {c.firstName} {c.lastName}{" "}
                    {c.company ? (
                      <span className="font-normal text-slate-500">
                        · {c.company}
                      </span>
                    ) : null}
                  </h2>
                  <p className="text-xs text-slate-600">
                    <a href={`mailto:${c.email}`} className="underline">
                      {c.email}
                    </a>
                    {c.phone ? ` · ${c.phone}` : ""} · {c.contactType}
                    {c.interest ? ` · ${c.interest}` : ""} ·{" "}
                    {formatIntakeDate(c.createdAt)}
                  </p>
                </div>
                <select
                  aria-label={`Status for ${c.firstName} ${c.lastName}`}
                  value={c.status ?? "new"}
                  disabled={isPending}
                  onChange={(e) =>
                    onUpdateStatus(c._id, e.target.value as ContactStatus)
                  }
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800"
                >
                  {CONTACT_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <p className="whitespace-pre-wrap rounded bg-slate-50 p-3 text-sm text-slate-800">
                {c.message}
              </p>

              {c.adminNotes && c.adminNotes.length > 0 ? (
                <ul className="space-y-1 border-t border-slate-100 pt-2 text-xs text-slate-600">
                  {c.adminNotes.map((n) => (
                    <li key={n.id}>
                      <strong>Note</strong> ({formatIntakeDate(n.createdAt)}):{" "}
                      {n.text}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Add internal note…"
                  value={noteDrafts[c._id] ?? ""}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({
                      ...prev,
                      [c._id]: e.target.value,
                    }))
                  }
                  className="flex-1 rounded border border-slate-300 px-2.5 py-1 text-xs"
                />
                <button
                  type="button"
                  disabled={isPending || !(noteDrafts[c._id] ?? "").trim()}
                  onClick={() =>
                    onAddNote(c._id, (noteDrafts[c._id] ?? "").trim(), () =>
                      setNoteDrafts((prev) => ({ ...prev, [c._id]: "" }))
                    )
                  }
                  className="rounded bg-slate-800 px-3 py-1 text-xs font-medium text-white disabled:opacity-40"
                >
                  Add note
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
