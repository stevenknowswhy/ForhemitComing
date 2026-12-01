// Public Supabase env for the RLS-bound clients (Phase 2 auth). Shared by
// the server and browser clients, so it must stay free of server-only
// imports (no next/headers here).
//
// URL: NEXT_PUBLIC_SUPABASE_URL (falls back to SUPABASE_URL, matching the
// admin lib in app/admin/lib/supabase.ts). Key: NEXT_PUBLIC_SUPABASE_ANON_KEY
// (falls back to NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY — the project issues
// the new publishable-key format; either is safe to expose, RLS is the
// boundary).

export function supabasePublicEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}
