import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { User } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

export interface SupabaseSession {
  response: NextResponse;
  user: User | null;
}

/**
 * Refreshes the Supabase auth session for this request (the standard
 * @supabase/ssr middleware step) and reports the current user.
 *
 * This runs ALONGSIDE the existing ADMIN_TOKEN admin gate in
 * middleware.ts — it does not replace or weaken it. When the Supabase
 * env vars are not configured, this is a pass-through with
 * user = null, which the /portal guard treats as "no session".
 */
export async function updateSession(
  request: NextRequest,
): Promise<SupabaseSession> {
  let response = NextResponse.next({ request });
  const config = getSupabasePublicConfig();
  if (!config) return { response, user: null };

  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // Do not run code between createServerClient and getUser: getUser
  // revalidates the token with the Supabase Auth server, and the
  // refreshed cookies above must be the ones carried forward.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { response, user };
}
