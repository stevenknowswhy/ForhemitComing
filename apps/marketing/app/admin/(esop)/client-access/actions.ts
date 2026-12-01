"use server";

// Step 8 — client invite action (Phase 2). One invite = one person + one
// case (RULED D2 A: repeat the action per viewer; each viewer gets their
// own login and their own case_access row, revocable individually).
//
// Guard: the existing ADMIN_TOKEN admin session (the /admin middleware
// already gates the page; the action re-verifies the cookie itself so it
// cannot be invoked outside that session). Supabase-admin-session
// acceptance for /admin arrives later in Phase 2 and does not change this
// action's internals.
//
// Effects, in order: invite (or reuse) the auth user with
// app_metadata.role = 'client' → insert the case_access row → write the
// manual_log entry. The service-role key is used server-side only, via
// app/admin/lib/supabase.ts and ./lib/auth-admin.

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-session";
import { sbGet, sbPost } from "../../lib/supabase";
import {
  findAuthUserByEmail,
  inviteAuthUser,
  setUserAppRole,
} from "./lib/auth-admin";

export type InviteClientResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

interface CaseLite {
  id: string;
  client_name: string;
}

export async function inviteClientAction(
  formData: FormData
): Promise<InviteClientResult> {
  const secret = process.env.ADMIN_TOKEN;
  const jar = await cookies();
  const authed = await verifyAdminSession(
    jar.get(COOKIE_NAME)?.value,
    secret
  );
  if (!authed) {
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

    await sbPost("case_access", {
      user_id: user.id,
      case_id: caseId,
      access: "client",
      granted_by: "admin",
    });

    await sbPost("manual_log", {
      kind: "client_invite",
      subject: email,
      detail: `${invitedNow ? "Invited" : "Granted access to"} ${email} as client viewer for case ${caseId} (${targetCase.client_name}); user ${user.id}; granted via /admin/client-access (ADMIN_TOKEN session).`,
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
