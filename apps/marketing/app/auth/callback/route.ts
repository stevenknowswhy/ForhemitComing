import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Magic-link landing route. Exchanges the one-time code for a session,
 * then routes by the user's app_metadata.role (set at invite time):
 * admin → /admin, client → /portal. Any other outcome lands back on
 * /login with a neutral notice — no account details are revealed.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        const role = (user?.app_metadata as { role?: unknown } | undefined)
          ?.role;
        if (role === "admin") {
          return NextResponse.redirect(`${origin}/admin`);
        }
        if (role === "client") {
          return NextResponse.redirect(`${origin}/portal`);
        }
        return NextResponse.redirect(`${origin}/login?notice=no-access`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/login?notice=link-expired`);
}
