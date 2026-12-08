"use server";

// Server actions for /admin/intake (B1.C + B7.4).
// Guards every mutation with the unified dual-accept admin session (B3)
// before calling Convex with the server-only ADMIN_TOKEN.

import { fetchAction, fetchMutation } from "convex/nextjs";
import { revalidatePath } from "next/cache";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { getAdminServerSession } from "@/lib/admin-server-auth";

async function requireAdminConvexToken(): Promise<string> {
  const session = await getAdminServerSession();
  if (!session.ok) {
    throw new Error("Unauthorized: Admin session required");
  }
  const token = process.env.ADMIN_TOKEN;
  if (!token?.length) {
    throw new Error("ADMIN_TOKEN is not configured on the server");
  }
  return token;
}

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

export async function updateContactStatusAction(
  id: string,
  status: "new" | "in-progress" | "responded" | "closed"
): Promise<ActionResult> {
  try {
    const adminToken = await requireAdminConvexToken();
    await fetchMutation(api.contactSubmissions.updateStatus, {
      id: id as Id<"contactSubmissions">,
      status,
      adminToken,
    });
    revalidatePath("/admin/intake");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Failed to update status",
    };
  }
}

export async function addContactNoteAction(
  id: string,
  text: string
): Promise<ActionResult> {
  const trimmed = text.trim();
  if (!trimmed) return { ok: false, error: "Note cannot be empty" };
  try {
    const adminToken = await requireAdminConvexToken();
    await fetchMutation(api.contactSubmissions.appendAdminNote, {
      id: id as Id<"contactSubmissions">,
      text: trimmed,
      adminToken,
    });
    revalidatePath("/admin/intake");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Failed to add note",
    };
  }
}

export async function updateJobApplicationStatusAction(
  id: string,
  status: "new" | "reviewing" | "interview-scheduled" | "rejected" | "hired"
): Promise<ActionResult> {
  try {
    const adminToken = await requireAdminConvexToken();
    await fetchMutation(api.jobApplications.updateStatus, {
      id: id as Id<"jobApplications">,
      status,
      adminToken,
    });
    revalidatePath("/admin/intake");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Failed to update application",
    };
  }
}

export async function createSelfGuidedPaymentAction(
  formData: FormData
): Promise<ActionResult<{ paymentId: string; payUrl: string; emailed: boolean }>> {
  const companyName = String(formData.get("companyName") ?? "").trim();
  const applicantEmail = String(formData.get("applicantEmail") ?? "")
    .trim()
    .toLowerCase();
  const sendNow = formData.get("sendEmail") === "on";
  if (!companyName) {
    return { ok: false, error: "Company name is required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail)) {
    return { ok: false, error: "Enter a valid applicant email." };
  }
  try {
    const adminToken = await requireAdminConvexToken();
    const paymentId = await fetchMutation(
      api.stripeCheckout.adminCreatePaymentRecord,
      {
        companyName,
        applicantEmail,
        adminToken,
      }
    );
    let emailed = false;
    if (sendNow) {
      const emailRes = await fetchAction(
        api.stripeCheckout.adminSendPaymentLinkEmail,
        {
          paymentId,
          adminToken,
        }
      );
      emailed = Boolean(emailRes.ok);
    }
    revalidatePath("/admin/intake");
    return {
      ok: true,
      data: {
        paymentId: String(paymentId),
        payUrl: `https://www.forhemit.com/pay/${paymentId}`,
        emailed,
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Failed to create payment link",
    };
  }
}

export async function sendSelfGuidedPaymentLinkAction(
  paymentId: string
): Promise<ActionResult> {
  try {
    const adminToken = await requireAdminConvexToken();
    const res = await fetchAction(
      api.stripeCheckout.adminSendPaymentLinkEmail,
      {
        paymentId: paymentId as Id<"selfServicePayments">,
        adminToken,
      }
    );
    if (!res.ok) {
      return { ok: false, error: res.error ?? "Email send failed" };
    }
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Email send failed",
    };
  }
}
