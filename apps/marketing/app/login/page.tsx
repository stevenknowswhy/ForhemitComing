import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./LoginForm";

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

  return (
    <main style={{ padding: 24, maxWidth: 420, margin: "48px auto" }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Sign in to Forhemit
      </h1>
      <p
        style={{
          opacity: 0.85,
          marginBottom: 20,
          fontSize: 14,
          lineHeight: 1.5,
        }}
      >
        Enter the email address your invitation was sent to, and we&rsquo;ll
        email you a sign-in link. No password needed. Access is by invitation
        only.
      </p>
      {noticeText && (
        <p
          role="alert"
          style={{
            fontSize: 14,
            lineHeight: 1.5,
            marginBottom: 20,
            padding: "10px 12px",
            borderRadius: 6,
            border: "1px solid rgba(127,127,127,0.4)",
          }}
        >
          {noticeText}
        </p>
      )}
      <LoginForm />
      <p style={{ marginTop: 24, fontSize: 14 }}>
        <Link href="/" style={{ textDecoration: "underline" }}>
          ← Home
        </Link>
      </p>
    </main>
  );
}
