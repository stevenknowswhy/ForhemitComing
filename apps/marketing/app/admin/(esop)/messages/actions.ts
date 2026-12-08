"use server";

// Admin portal-messages reply action (B5).
// Writes a Forhemit reply (`author_role = 'admin'`) into public.portal_messages
// using the server-side service-role client after verifying the unified admin
// session (B3 dual-accept).

import { revalidatePath } from "next/cache";
import { getAdminServerSession } from "@/lib/admin-server-auth";
import { sbPost } from "../../lib/supabase";
import { listAuthUsers } from "../client-access/lib/auth-admin";

export type ReplyMessageResult =
  | { ok: true }
  | { ok: false; error: string };

async function resolveAdminAuthorId(
  sessionUserId: string | null
): Promise<string | null> {
  if (sessionUserId) return sessionUserId;
  const users = await listAuthUsers();
  const adminUser = users.find(
    (u) => (u.app_metadata as { role?: unknown } | null)?.role === "admin"
  );
  return adminUser?.id ?? null;
}

export async function replyToPortalMessageAction(
  formData: FormData
): Promise<ReplyMessageResult> {
  const session = await getAdminServerSession();
  if (!session.ok) {
    return { ok: false, error: "Not authorized. Sign in to /admin first." };
  }

  const caseId = String(formData.get("case_id") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!caseId) {
    return { ok: false, error: "Missing case ID." };
  }
  if (!body || body.length > 4000) {
    return {
      ok: false,
      error: "Message must be between 1 and 4,000 characters.",
    };
  }

  try {
    const authorId = await resolveAdminAuthorId(session.userId);
    if (!authorId) {
      return {
        ok: false,
        error:
          "No Supabase admin user exists in auth.users yet. Create the admin Supabase Auth account (app_metadata.role = 'admin') before posting replies.",
      };
    }

    await sbPost("portal_messages", {
      case_id: caseId,
      author_id: authorId,
      author_role: "admin",
      body,
    });

    revalidatePath("/admin/messages");
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Could not send reply.",
    };
  }
}
