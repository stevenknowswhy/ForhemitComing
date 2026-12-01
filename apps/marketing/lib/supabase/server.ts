import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { getSupabasePublicConfig } from "./config";

/**
 * Server Supabase client (publishable key, RLS-bound) for server
 * components, route handlers, and server actions. Reads and writes
 * the session cookies via next/headers. Returns null when the
 * Supabase env vars are not set.
 */
export async function createClient(): Promise<SupabaseClient | null> {
  const config = getSupabasePublicConfig();
  if (!config) return null;
  const cookieStore = await cookies();
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component, where cookie writes are
          // not allowed — middleware (lib/supabase/middleware.ts)
          // refreshes the session cookies on every request, so it is
          // safe to ignore the write here.
        }
      },
    },
  });
}
