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

/**
 * True only when the session has actually completed MFA (current level
 * aal2). This is the admin API bar (F4): anything else, including a
 * missing or failed assurance lookup, does not pass. Callers that read
 * the level from Supabase must treat an error or empty result as a
 * failure, never as a pass.
 */
export function hasVerifiedMfa(
  currentLevel: string | null | undefined,
): boolean {
  return currentLevel === "aal2";
}

/**
 * True when the user has no verified factor to challenge against: the
 * session sits at aal1 and could not reach aal2 even after a challenge
 * (nextLevel is also aal1). Employee access requires verified AAL2, so
 * this state routes to mandatory enrollment instead of passing. Missing
 * assurance information (null or undefined on either level) returns
 * false: the caller cannot distinguish "no factor enrolled" from a
 * failed assurance lookup, and routing on a failed lookup could loop.
 */
export function needsMfaEnrollment(
  currentLevel: string | null | undefined,
  nextLevel: string | null | undefined,
): boolean {
  return currentLevel === "aal1" && nextLevel === "aal1";
}

/** The user's verified TOTP factor, if they have enrolled one. */
export function verifiedTotpFactor<T extends FactorLike>(
  factors: readonly T[],
): T | undefined {
  return factors.find(
    (f) => f.factor_type === "totp" && f.status === "verified",
  );
}
