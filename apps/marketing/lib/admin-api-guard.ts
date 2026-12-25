// Admin API route guard (OD-13 + B3 dual-accept).
//
// Next.js middleware does not cover API routes here (they are exempted in
// middleware.ts), so every /api/admin/** route handler must verify the admin
// session itself. Accepts EITHER:
//   1. Valid HMAC ADMIN_TOKEN cookie (`forhemit_admin_sess`), OR
//   2. Verified Supabase Auth session with `app_metadata.role === "admin"`
//      that has completed MFA in this session (assurance level aal2).
//
// F4: the Supabase path used to check the role alone, so an admin who had
// not enrolled in MFA, or had enrolled but not entered a code, could call
// the API directly (CRM import and export included). Employee access
// requires verified AAL2, so the Supabase path now requires it, and an
// assurance lookup that errors or returns nothing fails closed. The
// ADMIN_TOKEN path is unchanged; its future is the separate F3 question.

import { createServerClient } from "@supabase/ssr";
import { COOKIE_NAME, verifyAdminSession } from "./admin-session";
import { getSupabasePublicConfig } from "./supabase/config";
import { hasVerifiedMfa } from "./supabase/mfa";

interface ParsedCookie {
  name: string;
  value: string;
}

function parseCookieHeader(header: string | null): ParsedCookie[] {
  if (!header) return [];
  const out: ParsedCookie[] = [];
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    out.push({
      name: trimmed.slice(0, eq).trim(),
      value: trimmed.slice(eq + 1).trim(),
    });
  }
  return out;
}

/** Extract the admin session cookie value from a Request's Cookie header. */
export function readAdminCookie(request: Request): string | undefined {
  return parseCookieHeader(request.headers.get("cookie")).find(
    (c) => c.name === COOKIE_NAME
  )?.value;
}

async function isSupabaseAdminRequest(request: Request): Promise<boolean> {
  const config = getSupabasePublicConfig();
  if (!config) return false;
  const cookies = parseCookieHeader(request.headers.get("cookie"));
  // Skip network call if request carries no Supabase auth cookies at all.
  if (!cookies.some((c) => c.name.startsWith("sb-"))) return false;
  try {
    const supabase = createServerClient(config.url, config.key, {
      cookies: {
        getAll: () => cookies,
        setAll: () => {
          // Read-only verification inside API route handler.
        },
      },
    });
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if ((user?.app_metadata as { role?: unknown } | undefined)?.role !== "admin") {
      return false;
    }
    // F4: role alone is not enough. The session must have completed MFA
    // (aal2). An assurance lookup that errors or returns no data fails
    // closed: the request is rejected rather than waved through.
    const { data: aal, error: aalError } =
      await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aalError || !aal) return false;
    return hasVerifiedMfa(aal.currentLevel);
  } catch {
    return false;
  }
}

/** True when the request carries either a valid admin token cookie or a Supabase admin session. */
export async function isAdminRequest(request: Request): Promise<boolean> {
  const tokenOk = await verifyAdminSession(
    readAdminCookie(request),
    process.env.ADMIN_TOKEN
  );
  if (tokenOk) return true;
  return isSupabaseAdminRequest(request);
}

/** 401 response for unauthenticated admin API calls. */
export function unauthorizedResponse(): Response {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
