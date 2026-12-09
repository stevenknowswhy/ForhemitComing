"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Status = "idle" | "sending" | "sent" | "error";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setStatus("error");
      setError("Sign-in is temporarily unavailable. Please try again later.");
      return;
    }

    setStatus("sending");
    // Supabase's user lookup is case-sensitive on the address as typed,
    // while accounts are stored lowercased (the invite action lowercases
    // too) — normalize here or "Stefano.Stokes@…" is rejected as if the
    // user did not exist (found live 2026-12-09).
    const normalizedEmail = email.trim().toLowerCase();
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        // Invite-only: this form never creates an account. Accounts are
        // created by Forhemit's invite action (Phase 2 Step 8), and
        // public signup is disabled in Supabase Auth.
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (otpError) {
      setStatus("error");
      setError(
        "We couldn't send a sign-in link to that address. Invitations go to a specific email — check that the address matches your invitation, or open the link in your original invitation email first.",
      );
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <p className="text-sm leading-relaxed text-dsink" role="status">
        Check your email — we&rsquo;ve sent a sign-in link to{" "}
        <strong>{email.trim().toLowerCase()}</strong>. The link expires in
        60 minutes.
      </p>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold text-dsink">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "sending"}
          className="min-h-11 rounded-lg border border-linestrong bg-ground px-3 py-2 text-base text-dsink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        />
      </label>
      {error ? (
        <div
          className="text-sm leading-relaxed text-error"
          role="alert"
        >
          {error}
        </div>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 min-h-11 cursor-pointer rounded-full bg-actionbg px-5 py-2.5 text-sm font-semibold text-onaction transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:cursor-wait disabled:opacity-55"
      >
        {status === "sending" ? "Sending…" : "Email me a sign-in link"}
      </button>
    </form>
  );
}
