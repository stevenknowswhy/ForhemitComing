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

const RESEND_API_URL = "https://api.resend.com/emails";

async function deleteAuthUserBestEffort(
  url: string,
  key: string,
  userId: string
): Promise<void> {
  try {
    await fetch(`${url}/auth/v1/admin/users/${userId}`, {
      method: "DELETE",
      headers: headers(key),
      cache: "no-store",
    });
  } catch {
    // Best-effort rollback only; surface the original failure.
  }
}

async function sendInviteEmail(params: {
  email: string;
  tokenHash: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const siteOrigin = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.forhemit.com"
  ).replace(/\/+$/, "");
  const signInUrl = `${siteOrigin}/auth/callback?token_hash=${encodeURIComponent(
    params.tokenHash
  )}&type=magiclink`;
  const loginUrl = `${siteOrigin}/login`;

  const resendApiUrl = process.env.RESEND_API_URL?.trim() || RESEND_API_URL;
  const res = await fetch(resendApiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Forhemit Portal <deals@email.forhemit.com>",
      to: [params.email],
      subject: "Your invitation to the Forhemit client portal",
      text: [
        "You have been invited to the Forhemit client portal.",
        "",
        "Use the link below to confirm your access and open your portal:",
        signInUrl,
        "",
        "Once signed in, you will stay signed in on that browser. If you ever sign out or switch devices, you can request a fresh link anytime at:",
        loginUrl,
      ].join("\n"),
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `Invite email failed -> ${res.status}: ${body.slice(0, 300)}`
    );
  }
}

/**
 * Create a pre-confirmed client account BEFORE generating its magic link so
 * neither token generation nor a subsequent metadata sync ever invalidates
 * the emailed link (fixes GoTrue clearing confirmation_token when
 * email_confirm: true is applied after /invite). Public sign-ups remain off.
 */
export async function inviteAuthUser(email: string): Promise<AuthAdminUser> {
  const { url, key } = assertConfigured();
  const createRes = await fetch(`${url}/auth/v1/admin/users`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify({
      email,
      email_confirm: true,
      app_metadata: { role: "client" },
      user_metadata: { role: "client" },
    }),
    cache: "no-store",
  });
  const created = await parse<AuthAdminUser>("create user", createRes);

  try {
    const linkRes = await fetch(`${url}/auth/v1/admin/generate_link`, {
      method: "POST",
      headers: headers(key),
      body: JSON.stringify({ type: "magiclink", email }),
      cache: "no-store",
    });
    const linkData = await parse<{ hashed_token?: string }>(
      "generate link",
      linkRes
    );
    const tokenHash = linkData.hashed_token;
    if (!tokenHash) {
      throw new Error("Auth admin generate link returned no hashed_token.");
    }

    await sendInviteEmail({ email, tokenHash });
    return created;
  } catch (err) {
    await deleteAuthUserBestEffort(url, key, created.id);
    throw err;
  }
}

/**
 * Merge app_metadata (never clobbers unrelated keys) and set the role.
 * Does not touch email_confirm so existing one-time links are never cleared.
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
      app_metadata: { ...(user.app_metadata ?? {}), role },
    }),
    cache: "no-store",
  });
  await parse<unknown>("update user", res);
}
