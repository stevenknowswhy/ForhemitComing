"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { verifiedTotpFactor } from "@/lib/supabase/mfa";

interface EnrollData {
  factorId: string;
  qrCode: string;
  secret: string;
}

type Status = "loading" | "not-enrolled" | "enrolling" | "enrolled" | "error";

/**
 * Step 6 — TOTP MFA enrollment for the signed-in Supabase admin.
 *
 * Enroll → scan the QR code (or save the secret) → enter a code to
 * verify. From the next sign-in on, the /admin middleware requires
 * the code challenge (see app/login/mfa) before serving admin pages.
 *
 * Supabase issues no recovery codes: the secret shown during
 * enrollment is the recovery path, so it must be saved (1Password)
 * before verifying. If the authenticator is lost without the secret,
 * the factor has to be removed from the Supabase dashboard instead.
 */
export default function MfaSettings({ email }: { email: string | null }) {
  const [status, setStatus] = useState<Status>("loading");
  const [enroll, setEnroll] = useState<EnrollData | null>(null);
  const [factorId, setFactorId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    const supabase = createClient();
    if (!supabase) {
      setStatus("error");
      setError("Supabase is not configured in this browser session.");
      return;
    }
    const { data, error: listError } = await supabase.auth.mfa.listFactors();
    if (listError || !data) {
      setStatus("error");
      setError("Could not read your authenticator status. Try again.");
      return;
    }
    const factor = verifiedTotpFactor(data.totp ?? []);
    if (factor) {
      setFactorId(factor.id);
      setStatus("enrolled");
    } else {
      setFactorId(null);
      setStatus("not-enrolled");
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function startEnroll() {
    setError(null);
    setMessage(null);
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    // A previous half-finished enrollment leaves an unverified factor
    // behind, and Supabase refuses a second TOTP enroll while one
    // exists — clear any unverified factors first.
    const { data: existing } = await supabase.auth.mfa.listFactors();
    for (const f of existing?.all ?? []) {
      if (f.status === "unverified") {
        await supabase.auth.mfa.unenroll({ factorId: f.id });
      }
    }
    const { data, error: enrollError } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "Forhemit admin",
    });
    setBusy(false);
    if (enrollError || !data) {
      setError(
        enrollError?.message ??
          "Enrollment could not be started. Try again.",
      );
      return;
    }
    setEnroll({
      factorId: data.id,
      qrCode: data.totp.qr_code,
      secret: data.totp.secret,
    });
    setStatus("enrolling");
  }

  async function verifyEnroll(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const supabase = createClient();
    if (!supabase || !enroll) return;
    setBusy(true);
    const { data: challenge, error: challengeError } =
      await supabase.auth.mfa.challenge({ factorId: enroll.factorId });
    if (challengeError || !challenge) {
      setBusy(false);
      setError("That code didn't work. Check the current code and try again.");
      return;
    }
    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId: enroll.factorId,
      challengeId: challenge.id,
      code: code.trim(),
    });
    setBusy(false);
    if (verifyError) {
      setError("That code didn't work. Check the current code and try again.");
      return;
    }
    setEnroll(null);
    setCode("");
    setMessage(
      "Authenticator enrolled. From your next sign-in, admin access will ask for a code after the sign-in link.",
    );
    await refresh();
  }

  async function unenroll() {
    setError(null);
    setMessage(null);
    const supabase = createClient();
    if (!supabase || !factorId) return;
    if (
      !window.confirm(
        "Remove your authenticator? Admin sign-in will go back to the sign-in link alone until you enroll again.",
      )
    ) {
      return;
    }
    setBusy(true);
    const { error: unenrollError } = await supabase.auth.mfa.unenroll({
      factorId,
    });
    setBusy(false);
    if (unenrollError) {
      setError("The authenticator could not be removed. Try again.");
      return;
    }
    setMessage("Authenticator removed.");
    await refresh();
  }

  const inputStyle = {
    padding: 10,
    borderRadius: 6,
    border: "1px solid rgba(127,127,127,0.45)",
    background: "transparent",
    color: "inherit",
  } as const;
  const buttonStyle = {
    padding: "10px 14px",
    borderRadius: 6,
    border: "1px solid rgba(127,127,127,0.5)",
    background: "transparent",
    color: "inherit",
    cursor: busy ? "wait" : "pointer",
  } as const;

  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 560 }}>
      <p className="text-sm opacity-75">
        Signed in as {email ?? "a Supabase admin"}. Two-step verification
        uses a TOTP authenticator app (1Password, Apple Passwords, Google
        Authenticator, or similar).
      </p>

      {message && (
        <p className="text-sm" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      {status === "loading" && <p className="text-sm opacity-75">Loading…</p>}

      {status === "not-enrolled" && (
        <>
          <p className="text-sm">
            <strong>Status: not enrolled.</strong> Your admin sign-in is
            protected by the emailed sign-in link alone.
          </p>
          <div>
            <button
              type="button"
              style={buttonStyle}
              disabled={busy}
              onClick={() => void startEnroll()}
            >
              {busy ? "Starting…" : "Enroll an authenticator"}
            </button>
          </div>
        </>
      )}

      {status === "enrolling" && enroll && (
        <form style={{ display: "grid", gap: 14 }} onSubmit={verifyEnroll}>
          <p className="text-sm">
            1. Scan this QR code with your authenticator app:
          </p>
          {/* Supabase returns the QR as an SVG data URI. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={enroll.qrCode}
            alt="TOTP enrollment QR code"
            width={192}
            height={192}
            style={{ background: "#fff", padding: 8, borderRadius: 8 }}
          />
          <p className="text-sm">
            2. <strong>Save this secret in 1Password before you verify.</strong>{" "}
            It is your only recovery path if you lose the authenticator —
            Supabase does not issue recovery codes, and this secret is not
            shown again:
          </p>
          <code
            style={{
              ...inputStyle,
              display: "block",
              wordBreak: "break-all",
              letterSpacing: "0.08em",
            }}
          >
            {enroll.secret}
          </code>
          <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 14 }}>
              3. Enter the current 6-digit code to finish
            </span>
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
              disabled={busy}
              style={{ ...inputStyle, letterSpacing: "0.2em" }}
            />
          </label>
          <div>
            <button
              type="submit"
              style={buttonStyle}
              disabled={busy || code.trim().length < 6}
            >
              {busy ? "Verifying…" : "Verify and activate"}
            </button>
          </div>
        </form>
      )}

      {status === "enrolled" && (
        <>
          <p className="text-sm">
            <strong>Status: enrolled and active.</strong> After each
            sign-in link, admin pages ask for a current authenticator code
            before they open.
          </p>
          <div>
            <button
              type="button"
              style={buttonStyle}
              disabled={busy}
              onClick={() => void unenroll()}
            >
              {busy ? "Removing…" : "Remove authenticator"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
