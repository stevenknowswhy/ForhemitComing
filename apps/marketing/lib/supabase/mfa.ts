/**
 * MFA (TOTP) helpers for Supabase Auth.
 *
 * Supabase reports two assurance levels for a session: the level it
 * currently holds and the level it could reach. When a user has a
 * verified TOTP factor, a fresh magic-link session starts at aal1 with
 * nextLevel aal2 — that gap is exactly "a code is still owed", and it
 * closes only after a successful mfa challenge/verify in this session.
 */

export type AssuranceLevel = "aal1" | "aal2";

export interface FactorLike {
  id: string;
  factor_type: string;
  status: string;
}

/** True when this session still owes a TOTP challenge. */
export function needsMfaChallenge(
  currentLevel: string | null | undefined,
  nextLevel: string | null | undefined,
): boolean {
  return currentLevel === "aal1" && nextLevel === "aal2";
}

/** The user's verified TOTP factor, if they have enrolled one. */
export function verifiedTotpFactor<T extends FactorLike>(
  factors: readonly T[],
): T | undefined {
  return factors.find(
    (f) => f.factor_type === "totp" && f.status === "verified",
  );
}
