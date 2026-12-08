"use client";

import { useState, useTransition } from "react";
import {
  addContactNoteAction,
  createSelfGuidedPaymentAction,
  updateContactStatusAction,
  updateJobApplicationStatusAction,
} from "./actions";

export interface ContactRow {
  _id: string;
  contactType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  interest?: string;
  message: string;
  source?: string;
  status?: "new" | "in-progress" | "responded" | "closed";
  createdAt: number;
  adminNotes?: Array<{ id: string; text: string; createdAt: number }>;
}

export interface PaymentRow {
  _id: string;
  companyName: string;
  applicantEmail: string;
  status: "awaiting_payment" | "paid";
  amountTotal?: number;
  currency?: string;
  paidAt?: number;
  createdAt: number;
}

export interface CheckSummary {
  total: number;
  passCount: number;
  failCount: number;
  byRole: Record<string, number>;
  byIndustry: Record<string, number>;
  byFailReason: Record<string, number>;
  recent: Array<{
    _id: string;
    role: string;
    professionalType?: string;
    industry: string;
    result: "pass" | string[];
    createdAt: number;
  }>;
}

export interface JobApplicationRow {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  otherPosition?: string;
  resumeUrl?: string;
  status?: "new" | "reviewing" | "interview-scheduled" | "rejected" | "hired";
  createdAt: number;
}

export interface EarlyAccessRow {
  _id: string;
  email: string;
  source?: string;
  createdAt: number;
}

export interface NotifySignupRow {
  _id: string;
  email: string;
  sourcePage: string;
  createdAt: number;
}

export interface CommPrefRow {
  _id: string;
  email?: string;
  phone?: string;
  marketingEmail: boolean;
  marketingSms: boolean;
  educational: boolean;
  opportunities: boolean;
  withdrawnChannels?: string[];
  updatedAt: number;
}

export interface IntakeClientProps {
  contacts: ContactRow[];
  payments: PaymentRow[];
  checkSummary: CheckSummary | null;
  applications: JobApplicationRow[];
  earlyAccess: EarlyAccessRow[];
  notifySignups: NotifySignupRow[];
  commPrefs: CommPrefRow[];
  warnings: string[];
}

type TabKey = "contacts" | "payments" | "check" | "applications" | "signups";

function fmtDate(ms?: number): string {
  if (!ms) return "—";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(ms));
}

export default function IntakeClient({
  contacts,
  payments,
  checkSummary,
  applications,
  earlyAccess,
  notifySignups,
  commPrefs,
  warnings,
}: IntakeClientProps) {
  const [tab, setTab] = useState<TabKey>("contacts");
  const [contactFilter, setContactFilter] = useState<string>("all");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [createdPayUrl, setCreatedPayUrl] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredContacts =
    contactFilter === "all"
      ? contacts
      : contacts.filter((c) => (c.status ?? "new") === contactFilter);

  const tabs: Array<{ key: TabKey; label: string; count: number }> = [
    { key: "contacts", label: "Contacts", count: contacts.length },
    { key: "payments", label: "Self Guided Payments", count: payments.length },
    {
      key: "check",
      label: "2-Minute Check",
      count: checkSummary?.total ?? 0,
    },
    { key: "applications", label: "Job Applications", count: applications.length },
    {
      key: "signups",
      label: "Signups & Opt-In",
      count: earlyAccess.length + notifySignups.length + commPrefs.length,
    },
  ];

  function handleContactStatus(
    id: string,
    status: "new" | "in-progress" | "responded" | "closed"
  ) {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateContactStatusAction(id, status);
      if (!res.ok) setFeedback(res.error);
    });
  }

  function handleAddNote(id: string) {
    const text = (noteDrafts[id] ?? "").trim();
    if (!text) return;
    setFeedback(null);
    startTransition(async () => {
      const res = await addContactNoteAction(id, text);
      if (res.ok) {
        setNoteDrafts((prev) => ({ ...prev, [id]: "" }));
      } else {
        setFeedback(res.error);
      }
    });
  }

  function handleJobStatus(
    id: string,
    status: "new" | "reviewing" | "interview-scheduled" | "rejected" | "hired"
  ) {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateJobApplicationStatusAction(id, status);
      if (!res.ok) setFeedback(res.error);
    });
  }

  function handleCreatePayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    setFeedback(null);
    setCreatedPayUrl(null);
    startTransition(async () => {
      const res = await createSelfGuidedPaymentAction(fd);
      if (res.ok && res.data) {
        setCreatedPayUrl(res.data.payUrl);
        form.reset();
      } else if (!res.ok) {
        setFeedback(res.error);
      }
    });
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Intake &amp; payments</h1>
        <p className="mt-1 text-sm text-slate-600">
          Convex-backed website submissions, 2-Minute Check results, and Self
          Guided ($3,000) Stripe payment links — consolidated into{" "}
          <code>forhemit.com/admin</code>.
        </p>
      </div>

      {warnings.length > 0 ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 space-y-1"
        >
          <p className="font-semibold">Some Convex queries could not load:</p>
          {warnings.map((w, i) => (
            <p key={i}>• {w}</p>
          ))}
        </div>
      ) : null}

      {feedback ? (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800"
        >
          {feedback}
        </div>
      ) : null}

      <nav
        aria-label="Intake sections"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
      >
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#0E1C2F] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {t.label} ({t.count})
            </button>
          );
        })}
      </nav>

      {/* 1. Contacts */}
      {tab === "contacts" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">Filter status:</span>
            {["all", "new", "in-progress", "responded", "closed"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setContactFilter(st)}
                className={`rounded px-2.5 py-1 ${
                  contactFilter === st
                    ? "bg-slate-800 text-white"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredContacts.length === 0 ? (
            <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
              No contact submissions match this filter.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredContacts.map((c) => (
                <article
                  key={c._id}
                  className="rounded-lg border border-slate-200 bg-white p-4 shadow-xs space-y-2"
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
                        {fmtDate(c.createdAt)}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${c.firstName} ${c.lastName}`}
                      value={c.status ?? "new"}
                      disabled={isPending}
                      onChange={(e) =>
                        handleContactStatus(
                          c._id,
                          e.target.value as
                            | "new"
                            | "in-progress"
                            | "responded"
                            | "closed"
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-800"
                    >
                      <option value="new">new</option>
                      <option value="in-progress">in-progress</option>
                      <option value="responded">responded</option>
                      <option value="closed">closed</option>
                    </select>
                  </div>

                  <p className="whitespace-pre-wrap rounded bg-slate-50 p-3 text-sm text-slate-800">
                    {c.message}
                  </p>

                  {c.adminNotes && c.adminNotes.length > 0 ? (
                    <ul className="space-y-1 border-t border-slate-100 pt-2 text-xs text-slate-600">
                      {c.adminNotes.map((n) => (
                        <li key={n.id}>
                          <strong>Note</strong> ({fmtDate(n.createdAt)}):{" "}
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
                      onClick={() => handleAddNote(c._id)}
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
      ) : null}

      {/* 2. Self Guided Payments */}
      {tab === "payments" ? (
        <div className="space-y-6">
          <form
            onSubmit={handleCreatePayment}
            className="rounded-lg border border-slate-200 bg-white p-4 space-y-3"
          >
            <h2 className="text-sm font-semibold text-slate-900">
              Issue Self Guided ($3,000) payment link
            </h2>
            <p className="text-xs text-slate-600">
              For approved Self Guided applications only. Creates a bound{" "}
              <code>selfServicePayments</code> record and returns a single-company{" "}
              <code>/pay/&lt;id&gt;</code> URL.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                name="companyName"
                required
                placeholder="Company name"
                className="rounded border border-slate-300 px-3 py-1.5 text-sm"
              />
              <input
                name="applicantEmail"
                type="email"
                required
                placeholder="Applicant email"
                className="rounded border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isPending}
              className="rounded bg-[#0E1C2F] px-4 py-1.5 text-xs font-medium text-white disabled:opacity-50"
            >
              {isPending ? "Creating…" : "Create payment link"}
            </button>
            {createdPayUrl ? (
              <p className="rounded bg-slate-50 p-2 text-xs text-slate-800">
                Payment link ready:{" "}
                <code className="select-all font-mono">{createdPayUrl}</code>
              </p>
            ) : null}
          </form>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Company</th>
                  <th className="p-3">Applicant</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Pay URL</th>
                  <th className="p-3">Created / Paid</th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-4 text-slate-500">
                      No Self Guided payment records yet.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p._id} className="border-b border-slate-100">
                      <td className="p-3 font-medium text-slate-900">
                        {p.companyName}
                      </td>
                      <td className="p-3 text-slate-700">{p.applicantEmail}</td>
                      <td className="p-3">
                        <span
                          className={`rounded-full px-2 py-0.5 font-medium ${
                            p.status === "paid"
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-3">
                        {p.amountTotal !== undefined
                          ? `$${(p.amountTotal / 100).toFixed(2)}`
                          : "$3,000.00"}
                      </td>
                      <td className="p-3 font-mono text-[11px]">
                        /pay/{p._id}
                      </td>
                      <td className="p-3 text-slate-600">
                        {fmtDate(p.paidAt ?? p.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* 3. 2-Minute Check */}
      {tab === "check" ? (
        checkSummary ? (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Total checks</p>
                <p className="mt-1 text-2xl font-semibold">
                  {checkSummary.total}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Passed screen</p>
                <p className="mt-1 text-2xl font-semibold">
                  {checkSummary.passCount}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-500">Did not pass</p>
                <p className="mt-1 text-2xl font-semibold">
                  {checkSummary.failCount}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {(
                [
                  ["By role", checkSummary.byRole],
                  ["By industry", checkSummary.byIndustry],
                  ["Fail reasons", checkSummary.byFailReason],
                ] as const
              ).map(([heading, map]) => (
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
        ) : (
          <p className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
            2-Minute Check summary is not available yet (deploy Convex functions
            to enable <code>checkResponses:adminSummary</code>).
          </p>
        )
      ) : null}

      {/* 4. Job Applications */}
      {tab === "applications" ? (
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
                          handleJobStatus(
                            a._id,
                            e.target.value as
                              | "new"
                              | "reviewing"
                              | "interview-scheduled"
                              | "rejected"
                              | "hired"
                          )
                        }
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      >
                        <option value="new">new</option>
                        <option value="reviewing">reviewing</option>
                        <option value="interview-scheduled">
                          interview-scheduled
                        </option>
                        <option value="rejected">rejected</option>
                        <option value="hired">hired</option>
                      </select>
                    </td>
                    <td className="p-3 text-slate-600">
                      {fmtDate(a.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : null}

      {/* 5. Signups & Opt-In */}
      {tab === "signups" ? (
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
                  <li key={p._id} className="flex flex-wrap justify-between gap-2 py-2">
                    <span>
                      <strong>{p.email ?? p.phone ?? "—"}</strong>
                      {p.withdrawnChannels?.length
                        ? ` · Withdrawn: ${p.withdrawnChannels.join(", ")}`
                        : ` · Email:${p.marketingEmail ? "yes" : "no"} SMS:${p.marketingSms ? "yes" : "no"} Edu:${p.educational ? "yes" : "no"}`}
                    </span>
                    <span className="text-slate-500">{fmtDate(p.updatedAt)}</span>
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
                    <span className="text-slate-500">{fmtDate(s.createdAt)}</span>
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
                    <span className="text-slate-500">{fmtDate(s.createdAt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
