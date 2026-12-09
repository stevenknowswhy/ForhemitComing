// /admin/security — Step 6 MFA (TOTP) enrollment for Supabase admins.
//
// Enrollment is per-user and happens against the visitor's own
// Supabase session (the secret must land in their authenticator), so
// this page requires the Supabase sign-in path: an ADMIN_TOKEN-only
// session has no Supabase user to enroll and gets the explanation
// below instead. The /admin middleware already gates the page; this
// check only decides which body to render.

import Link from "next/link";
import { getAdminServerSession } from "@/lib/admin-server-auth";
import MfaSettings from "./MfaSettings";

export const dynamic = "force-dynamic";

export default async function SecurityPage() {
  const session = await getAdminServerSession();

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Security &amp; MFA
      </h1>
      <p className="text-sm opacity-75" style={{ marginBottom: 20 }}>
        Two-step verification (Step 6) for your admin account: an
        authenticator code on top of the emailed sign-in link.
      </p>

      {session.ok && session.method === "supabase" ? (
        <MfaSettings email={session.email} />
      ) : (
        <p className="text-sm" style={{ maxWidth: 560, lineHeight: 1.6 }}>
          You are signed in with the admin password (break-glass), which
          has no Supabase account to attach an authenticator to. To enroll,{" "}
          <Link
            href="/login"
            className="font-medium text-action underline underline-offset-4"
          >
            sign in with your emailed link
          </Link>{" "}
          as your @forhemit.com admin account, then return to this page.
        </p>
      )}
    </main>
  );
}
