import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

const NOTICES: Record<string, string> = {
  "no-access":
    "That sign-in worked, but this account doesn't have access yet. Portal and admin access are granted by invitation — if you were expecting access, contact Forhemit and we'll sort it out.",
  "link-expired":
    "That sign-in link couldn't be used — it may have expired or already been opened. Enter your email below and we'll send a fresh one.",
};

interface PageProps {
  searchParams: Promise<{ notice?: string }>;
}

export default async function LoginPage({ searchParams }: PageProps) {
  const { notice } = await searchParams;
  const noticeText = notice ? NOTICES[notice] : undefined;

  if (!notice) {
    const supabase = await createClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const role = (user?.app_metadata as { role?: unknown } | undefined)?.role;
      if (role === "client") {
        redirect("/portal");
      }
      if (role === "admin") {
        redirect("/admin");
      }
    }
  }

  return (
    <div className="min-h-screen bg-paper font-body text-dsink">
      <main className="mx-auto max-w-[460px] px-5 py-16">
        <div className="mb-8 border-b border-line pb-4">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[0.14em] text-dsink"
          >
            FORHEMIT
          </Link>
        </div>

        <div className="rounded-xl border border-line bg-surface p-6">
          <h1 className="text-2xl font-semibold tracking-tight text-dsink">
            Sign in to Forhemit
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-bodytext">
            Enter the email address your invitation was sent to, and we&rsquo;ll
            email you a sign-in link. Once signed in, you&rsquo;ll stay signed
            in on this browser &mdash; no password needed.
          </p>

          {noticeText ? (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-line bg-paper p-3 text-sm leading-relaxed text-dsink"
            >
              {noticeText}
            </p>
          ) : null}

          <div className="mt-5">
            <LoginForm />
          </div>
        </div>

        <p className="mt-6 text-sm">
          <Link
            href="/"
            className="font-medium text-action underline underline-offset-4"
          >
            ← Return to Forhemit.com
          </Link>
        </p>
      </main>
    </div>
  );
}
