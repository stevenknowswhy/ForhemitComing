"use client";

import { formatIntakeDate, formatPaymentAmount } from "../../lib/formatters";
import type { PaymentRow } from "../../types";

interface PaymentsTabProps {
  payments: PaymentRow[];
  isPending: boolean;
  createdPayUrl: string | null;
  onCreatePayment: (formData: FormData, resetForm: () => void) => void;
}

export function PaymentsTab({
  payments,
  isPending,
  createdPayUrl,
  onCreatePayment,
}: PaymentsTabProps) {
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
                  <td className="p-3">{formatPaymentAmount(p.amountTotal)}</td>
                  <td className="p-3 font-mono text-[11px]">/pay/{p._id}</td>
                  <td className="p-3 text-slate-600">
                    {formatIntakeDate(p.paidAt ?? p.createdAt)}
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
