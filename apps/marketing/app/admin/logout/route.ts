import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME } from "@/lib/admin-session";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut().catch(() => {
      // Best-effort signout when dual-accept Supabase session is present.
    });
  }
  const url = new URL("/admin/login", request.url);
  return NextResponse.redirect(url);
}
