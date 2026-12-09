"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { verifiedTotpFactor } from "@/lib/supabase/mfa";

type Status = "loading" | "ready" | "verifying" | "no-factor" | "unavailable";

/**
 * Step 6 MFA challenge: after a magic-link sign-in, an admin with a
 * verified TOTP factor lands here (the /admin middleware redirects)
 * and must enter a current authenticator code. A successful verify
 * raises the session to aal2, and the middleware then lets /admin
 * through.
 */
export function MfaChallengeForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [factorId, setFactorId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      if (!supabase) {
        if (!cancelled) setStatus("unavailable");
        return;
      }
      const { data, error: listError } =
        await supabase.auth.mfa.listFactors();
      if (cancelled) return;
      if (listError || !data) {
        setStatus("unavailable");
        return;
      }
      const factor = verifiedTotpFactor(data.totp ?? []);
      if (!factor) {
        setStatus("no-factor");
        return;
      }
      setFactorId(factor.id);
      setStatus("ready");
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const supabase = createClient();
    if (!supabase || !factorId) {
      setError("Sign-in is temporarily unavailable. Please try again later.");
      return;
    }
    setStatus("verifying");
    const { data: challenge, error: challengeError } =
      await supabase.auth.mfa.challenge({ factorId });
    if (challengeError || !challenge) {
      setStatus("ready");
      setError("That code didn't work. Check the current code and try again.");
      return;
    }
    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: code.trim(),
    });
    if (verifyError) {
      setStatus("ready");
      setError("That code didn't work. Check the current code and try again.");
      return;
    }
    router.push(nextPath);
    router.refresh();
  }

  if (status === "loading") {
    return <p className="text-sm text-bodytext">Checking your sign-in…</p>;
  }
  if (status === "unavailable") {
    return (
      <p role="alert" className="text-sm leading-relaxed text-dsink">
        Sign-in is temporarily unavailable. Please try again later.
      </p>
    );
  }
  if (status === "no-factor") {
    return (
      <p className="text-sm leading-relaxed text-dsink">
        No authenticator is enrolled for this account, so there is no code
        to enter. You can continue to{" "}
        <a className="font-medium text-action underline underline-offset-4" href={nextPath}>
          your destination
        </a>
        .
      </p>
    );
  }

  return (
    <form style={{ display: "grid", gap: 14 }} onSubmit={onSubmit}>
      <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span style={{ fontSize: 14 }}>Authenticator code</span>
        <input
          type="text"
          name="code"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]*"
          maxLength={7}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          disabled={status === "verifying"}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid rgba(127,127,127,0.45)",
            background: "transparent",
            color: "inherit",
            letterSpacing: "0.2em",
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
        disabled={status === "verifying" || code.trim().length < 6}
        style={{
          padding: "10px 14px",
          borderRadius: 6,
          border: "1px solid rgba(127,127,127,0.5)",
          background: "transparent",
          color: "inherit",
          cursor: status === "verifying" ? "wait" : "pointer",
          marginTop: 4,
        }}
      >
        {status === "verifying" ? "Verifying…" : "Verify code"}
      </button>
    </form>
  );
}
