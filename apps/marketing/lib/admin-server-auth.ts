// Unified server-side admin session helper for Server Actions and Server
// Components (B3 Option A dual-accept): accepts EITHER a verified Supabase
// Auth session with `app_metadata.role === "admin"` OR the existing HMAC
// `ADMIN_TOKEN` cookie. Never retires `ADMIN_TOKEN` — both paths stay live
// until owner MFA + Supabase admin cutover is explicitly completed.

import { cookies } from "next/headers";
import { COOKIE_NAME, verifyAdminSession } from "./admin-session";
import { createClient } from "./supabase/server";

export type AdminSessionResult =
  | { ok: true; method: "supabase"; userId: string; email: string | null }
  | { ok: true; method: "token"; userId: null; email: null }
  | { ok: false };

export async function getAdminServerSession(): Promise<AdminSessionResult> {
  const jar = await cookies();
  const tokenOk = await verifyAdminSession(
    jar.get(COOKIE_NAME)?.value,
    process.env.ADMIN_TOKEN
  );
  if (tokenOk) {
    // Also check if a Supabase admin user is signed in so actions that record
    // an author UUID (like portal_messages) can attribute it directly.
    const supabase = await createClient();
    if (supabase) {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        const role = (user?.app_metadata as { role?: unknown } | undefined)?.role;
        if (user && role === "admin") {
          return {
            ok: true,
            method: "supabase",
            userId: user.id,
            email: user.email ?? null,
          };
        }
      } catch {
        // Fall through to token-verified session.
      }
    }
    return { ok: true, method: "token", userId: null, email: null };
  }

  const supabase = await createClient();
  if (!supabase) return { ok: false };
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const role = (user?.app_metadata as { role?: unknown } | undefined)?.role;
    if (user && role === "admin") {
      return {
        ok: true,
        method: "supabase",
        userId: user.id,
        email: user.email ?? null,
      };
    }
  } catch {
    // Treat Supabase lookup failure as unauthenticated.
  }
  return { ok: false };
}
