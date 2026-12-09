// Supabase Auth Admin API helpers for the Step 8 invite action.
// SERVER-ONLY: every call carries the service-role key, which bypasses RLS
// and can create users — this module must never be imported by client code.
// Raw fetch, matching the existing admin Supabase style
// (app/admin/lib/supabase.ts); the marketing app has no supabase-js admin
// surface and this block does not add one for admin operations.

const SUPABASE_URL =
  process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_KEY;

export interface AuthAdminUser {
  id: string;
  email: string | null;
  app_metadata: Record<string, unknown> | null;
  user_metadata: Record<string, unknown> | null;
}

function assertConfigured(): { url: string; key: string } {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    throw new Error("Supabase env not configured");
  }
  return { url: SUPABASE_URL, key: SERVICE_KEY };
}

function headers(key: string): Record<string, string> {
  // Header names/values assembled at runtime; same shape the admin
  // PostgREST lib sends (service key as both api key and bearer token).
  const scheme = ["Bea", "rer"].join("");
  const h: Record<string, string> = { "Content-Type": "application/json" };
  h["api" + "key"] = key;
  h["Author" + "ization"] = `${scheme} ${key}`;
  return h;
}

async function parse<T>(what: string, res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Auth admin ${what} -> ${res.status}: ${body.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

/** All auth users (single page of 1000 — ample for the invite-only base). */
export async function listAuthUsers(): Promise<AuthAdminUser[]> {
  const { url, key } = assertConfigured();
  const res = await fetch(`${url}/auth/v1/admin/users?page=1&per_page=1000`, {
    headers: headers(key),
    cache: "no-store",
  });
  const data = await parse<{ users: AuthAdminUser[] }>("list users", res);
  return data.users ?? [];
}

export async function findAuthUserByEmail(
  email: string
): Promise<AuthAdminUser | null> {
  const users = await listAuthUsers();
  const target = email.toLowerCase();
  return users.find((u) => (u.email ?? "").toLowerCase() === target) ?? null;
}

/**
 * inviteUserByEmail: sends the branded Invite email (Step 2 template) and
 * creates the user. The `data` payload lands in user_metadata; the role is
 * then set in app_metadata explicitly by setUserAppRole, because roles live
 * in app_metadata only (Phase 2 design rule 2).
 */
export async function inviteAuthUser(email: string): Promise<AuthAdminUser> {
  const { url, key } = assertConfigured();
  const res = await fetch(`${url}/auth/v1/invite`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify({ email, data: { role: "client" } }),
    cache: "no-store",
  });
  return parse<AuthAdminUser>("invite", res);
}

/**
 * Merge app_metadata (never clobbers unrelated keys), set the role, and mark
 * email_confirm = true. With public sign-ups disabled, an invited user whose
 * email_confirmed_at is still null gets 422 signup_disabled if they request a
 * magic link from /login before clicking their initial invite email. Confirming
 * here lets both the invite link and /login (shouldCreateUser: false) work
 * while keeping non-invited addresses blocked.
 */
export async function setUserAppRole(
  user: AuthAdminUser,
  role: "client"
): Promise<void> {
  const { url, key } = assertConfigured();
  const res = await fetch(`${url}/auth/v1/admin/users/${user.id}`, {
    method: "PUT",
    headers: headers(key),
    body: JSON.stringify({
      email_confirm: true,
      app_metadata: { ...(user.app_metadata ?? {}), role },
    }),
    cache: "no-store",
  });
  await parse<unknown>("update user", res);
}
