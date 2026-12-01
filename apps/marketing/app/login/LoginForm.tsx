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
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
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
        "We couldn't send a sign-in link to that address. Invitations go to a specific email — check that the address matches the one your invitation was sent to.",
      );
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <p style={{ fontSize: 14, lineHeight: 1.5 }} role="status">
        Check your email — we&rsquo;ve sent a sign-in link to{" "}
        <strong>{email.trim()}</strong>. The link expires in 60 minutes.
      </p>
    );
  }

  return (
    <form style={{ display: "grid", gap: 14 }} onSubmit={onSubmit}>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span style={{ fontSize: 14 }}>Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "sending"}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid rgba(127,127,127,0.45)",
            background: "transparent",
            color: "inherit",
          }}
        />
      </label>
      {error && (
        <div style={{ fontSize: 14, lineHeight: 1.5 }} role="alert">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        style={{
          padding: "10px 14px",
          borderRadius: 6,
          border: "1px solid rgba(127,127,127,0.5)",
          background: "transparent",
          color: "inherit",
          cursor: status === "sending" ? "wait" : "pointer",
          marginTop: 4,
        }}
      >
        {status === "sending" ? "Sending…" : "Email me a sign-in link"}
      </button>
    </form>
  );
}
