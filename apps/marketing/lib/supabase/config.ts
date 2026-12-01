/**
 * Supabase public configuration for the marketing app.
 *
 * The publishable key (Supabase's current name for the anon key) is safe
 * to expose in the browser: every read through these clients is bound by
 * Postgres row-level security. The service-role key is never used in
 * this app — it belongs only to server-side sync jobs elsewhere.
 *
 * Returns null when the env vars are absent (e.g. a build without
 * Supabase configured) so callers can degrade gracefully instead of
 * throwing at import time.
 */
export interface SupabasePublicConfig {
  url: string;
  key: string;
}

export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url, key };
}
