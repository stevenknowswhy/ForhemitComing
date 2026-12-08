"use client";

import { useState, useTransition } from "react";
import {
  addContactNoteAction,
  createSelfGuidedPaymentAction,
  sendSelfGuidedPaymentLinkAction,
  updateContactStatusAction,
  updateJobApplicationStatusAction,
} from "./actions";
import {
  ApplicationsTab,
  CheckTab,
  ContactsTab,
  PaymentsTab,
  SignupsTab,
} from "./components";
import type {
  ContactStatus,
  IntakeClientProps,
  JobApplicationStatus,
  TabKey,
} from "./types";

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
  const [feedback, setFeedback] = useState<string | null>(null);
  const [createdPayUrl, setCreatedPayUrl] = useState<string | null>(null);
  const [createdEmailed, setCreatedEmailed] = useState(false);
  const [isPending, startTransition] = useTransition();

  const tabs: Array<{ key: TabKey; label: string; count: number }> = [
    { key: "contacts", label: "Contacts", count: contacts.length },
    { key: "payments", label: "Self Guided Payments", count: payments.length },
    { key: "check", label: "2-Minute Check", count: checkSummary?.total ?? 0 },
    {
      key: "applications",
      label: "Job Applications",
      count: applications.length,
    },
    {
      key: "signups",
      label: "Signups & Opt-In",
      count: earlyAccess.length + notifySignups.length + commPrefs.length,
    },
  ];

  function handleContactStatus(id: string, status: ContactStatus) {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateContactStatusAction(id, status);
      if (!res.ok) setFeedback(res.error);
    });
  }

  function handleAddNote(id: string, text: string, onSuccess: () => void) {
    if (!text) return;
    setFeedback(null);
    startTransition(async () => {
      const res = await addContactNoteAction(id, text);
      if (res.ok) onSuccess();
      else setFeedback(res.error);
    });
  }

  function handleJobStatus(id: string, status: JobApplicationStatus) {
    setFeedback(null);
    startTransition(async () => {
      const res = await updateJobApplicationStatusAction(id, status);
      if (!res.ok) setFeedback(res.error);
    });
  }

  function handleCreatePayment(formData: FormData, resetForm: () => void) {
    setFeedback(null);
    setCreatedPayUrl(null);
    setCreatedEmailed(false);
    startTransition(async () => {
      const res = await createSelfGuidedPaymentAction(formData);
      if (res.ok && res.data) {
        setCreatedPayUrl(res.data.payUrl);
        setCreatedEmailed(res.data.emailed);
        resetForm();
      } else if (!res.ok) {
        setFeedback(res.error);
      }
    });
  }

  function handleSendPaymentEmail(paymentId: string, onSent: () => void) {
    setFeedback(null);
    startTransition(async () => {
      const res = await sendSelfGuidedPaymentLinkAction(paymentId);
      if (res.ok) onSent();
      else setFeedback(res.error);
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
          className="space-y-1 rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900"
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
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === t.key
                ? "bg-[#0E1C2F] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </nav>

      {tab === "contacts" ? (
        <ContactsTab
          contacts={contacts}
          isPending={isPending}
          onUpdateStatus={handleContactStatus}
          onAddNote={handleAddNote}
        />
      ) : null}
      {tab === "payments" ? (
        <PaymentsTab
          payments={payments}
          isPending={isPending}
          createdPayUrl={createdPayUrl}
          createdEmailed={createdEmailed}
          onCreatePayment={handleCreatePayment}
          onSendPaymentEmail={handleSendPaymentEmail}
        />
      ) : null}
      {tab === "check" ? <CheckTab summary={checkSummary} /> : null}
      {tab === "applications" ? (
        <ApplicationsTab
          applications={applications}
          isPending={isPending}
          onUpdateStatus={handleJobStatus}
        />
      ) : null}
      {tab === "signups" ? (
        <SignupsTab
          commPrefs={commPrefs}
          earlyAccess={earlyAccess}
          notifySignups={notifySignups}
        />
      ) : null}
    </section>
  );
}
