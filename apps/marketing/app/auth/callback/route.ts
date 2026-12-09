import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const ALLOWED_OTP_TYPES = new Set<EmailOtpType>(["magiclink", "invite", "email"]);

function isAllowedOtpType(value: string | null): value is EmailOtpType {
  return value !== null && ALLOWED_OTP_TYPES.has(value as EmailOtpType);
}

/**
 * Magic-link and invite landing route. Exchanges either a PKCE `?code=`
 * or a `?token_hash=&type=` OTP link (sent by invited-client onboarding)
 * for a session, then routes by the user's app_metadata.role:
 * admin → /admin, client → /portal. Any other outcome lands back on
 * /login with a neutral notice — no account details are revealed.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const otpType = searchParams.get("type");

  const supabase = await createClient();
  if (supabase && (code || (tokenHash && isAllowedOtpType(otpType)))) {
    const authResult = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : await supabase.auth.verifyOtp({
          token_hash: tokenHash!,
          type: otpType as EmailOtpType,
        });

    if (!authResult.error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const role = (user?.app_metadata as { role?: unknown } | undefined)?.role;
      if (role === "admin") {
        return NextResponse.redirect(`${origin}/admin`);
      }
      if (role === "client") {
        return NextResponse.redirect(`${origin}/portal`);
      }
      return NextResponse.redirect(`${origin}/login?notice=no-access`);
    }
  }

  return NextResponse.redirect(`${origin}/login?notice=link-expired`);
}
