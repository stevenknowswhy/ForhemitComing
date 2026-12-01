// RLS-bound Supabase browser client (Phase 2 auth). Used by client
// components that act as the signed-in user — currently the portal message
// composer (insert-only into portal_messages; RLS enforces
// author_id = auth.uid() and case access). Anon/publishable key only.

import { createBrowserClient } from "@supabase/ssr";
import { supabasePublicEnv } from "./env";

export function createSupabaseBrowserClient() {
  const env = supabasePublicEnv();
  if (!env) {
    throw new Error(
      "Supabase public env not configured (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY)"
    );
  }
  return createBrowserClient(env.url, env.key);
}
