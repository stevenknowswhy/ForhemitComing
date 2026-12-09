import type { Metadata } from "next";
import Link from "next/link";
import { MfaChallengeForm } from "./MfaChallengeForm";

export const metadata: Metadata = {
  title: "Two-step verification",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function MfaChallengePage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const nextPath =
    typeof next === "string" && next.startsWith("/admin") ? next : "/admin";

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
            Two-step verification
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-bodytext">
            Enter the current 6-digit code from your authenticator app to
            finish signing in.
          </p>

          <div className="mt-5">
            <MfaChallengeForm nextPath={nextPath} />
          </div>
        </div>

        <p className="mt-6 text-sm">
          <Link
            href="/auth/signout"
            className="font-medium text-action underline underline-offset-4"
          >
            Sign out and use a different account
          </Link>
        </p>
      </main>
    </div>
  );
}
