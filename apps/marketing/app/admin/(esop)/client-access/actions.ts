"use server";

// Step 8 + B5 — client invite & revoke actions (Phase 2).
// One invite = one person + one case (RULED D2 A: repeat per viewer; each
// viewer gets their own login and case_access row, revocable individually).
//
// Guard: unified dual-accept admin session (B3 Option A — accepts either
// Supabase Auth role='admin' OR ADMIN_TOKEN cookie).

import { revalidatePath } from "next/cache";
import { getAdminServerSession } from "@/lib/admin-server-auth";
import { sbDelete, sbGet, sbPost } from "../../lib/supabase";
import {
  findAuthUserByEmail,
  inviteAuthUser,
  setUserAppRole,
} from "./lib/auth-admin";

export type InviteClientResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

export type RevokeClientResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

interface CaseLite {
  id: string;
  client_name: string;
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function inviteClientAction(
  formData: FormData
): Promise<InviteClientResult> {
  const session = await getAdminServerSession();
  if (!session.ok) {
    return { ok: false, error: "Not authorized. Sign in to /admin first." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const caseId = String(formData.get("case_id") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (!caseId) {
    return { ok: false, error: "Choose a case." };
  }

  try {
    const cases = await sbGet<CaseLite[]>(
      `cases?select=id,client_name&id=eq.${encodeURIComponent(caseId)}`
    );
    const targetCase = cases[0];
    if (!targetCase) {
      return { ok: false, error: `Case ${caseId} was not found.` };
    }

    let user = await findAuthUserByEmail(email);
    let invitedNow = false;
    if (!user) {
      user = await inviteAuthUser(email);
      invitedNow = true;
    }

    const existingRole = user.app_metadata?.role;
    if (existingRole === "admin") {
      return {
        ok: false,
        error:
          "That address belongs to an admin account; it cannot also be a client login.",
      };
    }
    if (existingRole !== "client") {
      await setUserAppRole(user, "client");
    }

    const existing = await sbGet<Array<{ user_id: string }>>(
      `case_access?select=user_id&user_id=eq.${user.id}&case_id=eq.${encodeURIComponent(caseId)}`
    );
    if (existing.length > 0) {
      return {
        ok: true,
        message: `${email} already has access to ${targetCase.client_name} (${caseId}). Nothing changed.`,
      };
    }

    const grantedBy =
      session.method === "supabase" ? session.email ?? session.userId : "admin";

    await sbPost("case_access", {
      user_id: user.id,
      case_id: caseId,
      access: "client",
      granted_by: grantedBy,
    });

    await sbPost("manual_log", {
      kind: "client_invite",
      subject: email,
      detail: `${invitedNow ? "Invited" : "Granted access to"} ${email} as client viewer for case ${caseId} (${targetCase.client_name}); user ${user.id}; granted via /admin/client-access (${session.method} session).`,
      done: true,
    });

    revalidatePath("/admin/client-access");
    return {
      ok: true,
      message: invitedNow
        ? `Invite sent to ${email} and access granted to ${targetCase.client_name} (${caseId}).`
        : `${email} already had a login; access granted to ${targetCase.client_name} (${caseId}).`,
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Invite failed.",
    };
  }
}

export async function revokeClientAccessAction(
  formData: FormData
): Promise<RevokeClientResult> {
  const session = await getAdminServerSession();
  if (!session.ok) {
    return { ok: false, error: "Not authorized. Sign in to /admin first." };
  }

  const userId = String(formData.get("user_id") ?? "").trim();
  const caseId = String(formData.get("case_id") ?? "").trim();
  const viewerEmail = String(formData.get("email") ?? "").trim();
  if (!UUID_RE.test(userId) || !caseId) {
    return { ok: false, error: "Invalid viewer or case identifier." };
  }

  try {
    await sbDelete("case_access", {
      user_id: `eq.${userId}`,
      case_id: `eq.${caseId}`,
    });

    await sbPost("manual_log", {
      kind: "client_revoke",
      subject: viewerEmail || userId,
      detail: `Revoked portal access for ${viewerEmail || userId} on case ${caseId} via /admin/client-access (${session.method} session).`,
      done: true,
    });

    revalidatePath("/admin/client-access");
    return {
      ok: true,
      message: `Revoked access for ${viewerEmail || userId} on ${caseId}.`,
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Revoke failed.",
    };
  }
}
