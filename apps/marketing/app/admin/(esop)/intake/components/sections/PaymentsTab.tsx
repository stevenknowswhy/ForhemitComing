"use client";

import { useState } from "react";
import { formatIntakeDate, formatPaymentAmount } from "../../lib/formatters";
import type { PaymentRow } from "../../types";

interface PaymentsTabProps {
  payments: PaymentRow[];
  isPending: boolean;
  createdPayUrl: string | null;
  createdEmailed: boolean;
  onCreatePayment: (formData: FormData, resetForm: () => void) => void;
  onSendPaymentEmail: (paymentId: string, onSent: () => void) => void;
}

export function PaymentsTab({
  payments,
  isPending,
  createdPayUrl,
  createdEmailed,
  onCreatePayment,
  onSendPaymentEmail,
}: PaymentsTabProps) {
  const [sentIds, setSentIds] = useState<Record<string, boolean>>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    onCreatePayment(new FormData(form), () => form.reset());
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-lg border border-slate-200 bg-white p-4"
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
        <label className="flex items-center gap-2 text-xs text-slate-700">
          <input type="checkbox" name="sendEmail" />
          Email the approval &amp; payment link to the applicant immediately
        </label>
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
            {createdEmailed ? " — Approval email sent." : ""}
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
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-slate-500">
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
                  <td className="p-3">{formatPaymentAmount(p.amountTotal)}</td>
                  <td className="p-3 font-mono text-[11px]">/pay/{p._id}</td>
                  <td className="p-3 text-slate-600">
                    {formatIntakeDate(p.paidAt ?? p.createdAt)}
                  </td>
                  <td className="p-3">
                    {p.status === "awaiting_payment" ? (
                      sentIds[p._id] ? (
                        <span className="text-slate-600">Email sent</span>
                      ) : (
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() =>
                            onSendPaymentEmail(p._id, () =>
                              setSentIds((prev) => ({ ...prev, [p._id]: true }))
                            )
                          }
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
                        >
                          Email link
                        </button>
                      )
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
