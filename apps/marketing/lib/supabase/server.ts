// RLS-bound Supabase server client (Phase 2 auth, Step 5 wiring — portal
// block). Built on @supabase/ssr: the client carries the signed-in user's
// session from cookies, so every query runs as that user and Postgres RLS
// decides what is visible. The anon/publishable key is safe to expose; the
// service-role key is NEVER used here (admin service-role access lives in
// app/admin/lib/supabase.ts, server-only).
//
// Env: NEXT_PUBLIC_SUPABASE_URL (falls back to SUPABASE_URL, matching the
// admin lib), NEXT_PUBLIC_SUPABASE_ANON_KEY (falls back to
// NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY — the project issues the new
// publishable-key format).

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabasePublicEnv } from "./env";

export async function createSupabaseServerClient() {
  const env = supabasePublicEnv();
  if (!env) {
    throw new Error(
      "Supabase public env not configured (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY)"
    );
  }
  const cookieStore = await cookies();
  return createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component, where cookies are read-only.
          // The Step 5 middleware refreshes the session, so this is safe
          // to ignore (standard @supabase/ssr guidance).
        }
      },
    },
  });
}
