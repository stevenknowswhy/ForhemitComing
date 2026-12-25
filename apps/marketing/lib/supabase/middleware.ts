import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { User } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

export interface SupabaseSession {
  response: NextResponse;
  user: User | null;
  /** Authenticator assurance levels for this session (null when unknown). */
  aal: { currentLevel: string | null; nextLevel: string | null } | null;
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
  if (!config) return { response, user: null, aal: null };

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

  // Assurance levels come from the session's own claims (no extra
  // network call in supabase-js): nextLevel aal2 with currentLevel aal1
  // means the user has a verified TOTP factor and still owes a code.
  let aal: SupabaseSession["aal"] = null;
  if (user) {
    try {
      const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (data) {
        aal = {
          currentLevel: data.currentLevel,
          nextLevel: data.nextLevel,
        };
      }
    } catch {
      // Leave aal null on a claims-parsing failure. The admin gate in
      // middleware.ts treats a null aal for a Supabase admin as a failed
      // lookup and fails closed (redirect to the MFA challenge), rather
      // than waving the session through.
      aal = null;
    }
  }

  return { response, user, aal };
}
