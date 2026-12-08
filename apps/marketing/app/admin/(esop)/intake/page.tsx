// /admin/intake (B1.C + B7.4) — Consolidated Convex intake & payments view
// inside forhemit.com/admin. Uses server-side fetchQuery with ADMIN_TOKEN;
// each dataset degrades independently if a newly-added Convex query has not
// been deployed yet.

import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import IntakeClient, {
  type CheckSummary,
  type CommPrefRow,
  type ContactRow,
  type EarlyAccessRow,
  type JobApplicationRow,
  type NotifySignupRow,
  type PaymentRow,
} from "./IntakeClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Intake & payments",
  description:
    "Website contact submissions, 2-Minute Check results, Self Guided Stripe payments, and job applications",
};

async function safeQuery<T>(
  label: string,
  fn: () => Promise<T>,
  fallback: T,
  warnings: string[]
): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    const msg = e instanceof Error ? e.message.slice(0, 140) : String(e);
    warnings.push(`${label}: ${msg}`);
    return fallback;
  }
}

export default async function AdminIntakePage() {
  const adminToken = process.env.ADMIN_TOKEN;
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;

  if (!adminToken || !convexUrl) {
    return (
      <section>
        <h1 className="text-2xl font-semibold">Intake &amp; payments</h1>
        <p className="mt-2 text-sm text-slate-600">
          Convex or ADMIN_TOKEN is not configured on this server.
        </p>
      </section>
    );
  }

  const warnings: string[] = [];

  const [
    contacts,
    payments,
    checkSummary,
    applications,
    earlyAccess,
    notifySignups,
    commPrefs,
  ] = await Promise.all([
    safeQuery<ContactRow[]>(
      "contactSubmissions:list",
      () =>
        fetchQuery(api.contactSubmissions.list, {
          adminToken,
          limit: 200,
        }) as Promise<ContactRow[]>,
      [],
      warnings
    ),
    safeQuery<PaymentRow[]>(
      "stripeCheckout:adminList",
      () =>
        fetchQuery(api.stripeCheckout.adminList, {
          adminToken,
          limit: 200,
        }) as Promise<PaymentRow[]>,
      [],
      warnings
    ),
    safeQuery<CheckSummary | null>(
      "checkResponses:adminSummary",
      () =>
        fetchQuery(api.checkResponses.adminSummary, {
          adminToken,
          limit: 500,
        }) as Promise<CheckSummary>,
      null,
      warnings
    ),
    safeQuery<JobApplicationRow[]>(
      "jobApplications:list",
      () =>
        fetchQuery(api.jobApplications.list, {
          adminToken,
          limit: 200,
        }) as Promise<JobApplicationRow[]>,
      [],
      warnings
    ),
    safeQuery<EarlyAccessRow[]>(
      "earlyAccessSignups:list",
      () =>
        fetchQuery(api.earlyAccessSignups.list, {
          adminToken,
          limit: 200,
        }) as Promise<EarlyAccessRow[]>,
      [],
      warnings
    ),
    safeQuery<NotifySignupRow[]>(
      "notifySignups:adminList",
      () =>
        fetchQuery(api.notifySignups.adminList, {
          adminToken,
          limit: 200,
        }) as Promise<NotifySignupRow[]>,
      [],
      warnings
    ),
    safeQuery<CommPrefRow[]>(
      "communicationPreferences:adminList",
      () =>
        fetchQuery(api.communicationPreferences.adminList, {
          adminToken,
          limit: 200,
        }) as Promise<CommPrefRow[]>,
      [],
      warnings
    ),
  ]);

  return (
    <IntakeClient
      contacts={contacts}
      payments={payments}
      checkSummary={checkSummary}
      applications={applications}
      earlyAccess={earlyAccess}
      notifySignups={notifySignups}
      commPrefs={commPrefs}
      warnings={warnings}
    />
  );
}
