import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Signs the current Supabase session out and returns to /login.
 * Mirrors the /admin/logout route-handler shape; accepts both GET
 * (link) and POST (form) so either UI pattern can use it.
 */
async function signOut(request: Request) {
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);
}

export async function GET(request: Request) {
  return signOut(request);
}

export async function POST(request: Request) {
  return signOut(request);
}
