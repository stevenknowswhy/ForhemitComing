// @vitest-environment node

import { describe, expect, it } from "vitest";
import {
  needsMfaChallenge,
  needsMfaEnrollment,
  verifiedTotpFactor,
} from "./mfa";

describe("needsMfaChallenge", () => {
  it("is true only when a verified factor exists but the session is aal1", () => {
    expect(needsMfaChallenge("aal1", "aal2")).toBe(true);
    expect(needsMfaChallenge("aal2", "aal2")).toBe(false);
    expect(needsMfaChallenge("aal1", "aal1")).toBe(false);
    expect(needsMfaChallenge(null, null)).toBe(false);
    expect(needsMfaChallenge(undefined, "aal2")).toBe(false);
  });
});

describe("needsMfaEnrollment", () => {
  it("is true only when no verified factor exists (aal1 session, aal1 ceiling)", () => {
    expect(needsMfaEnrollment("aal1", "aal1")).toBe(true);
    expect(needsMfaEnrollment("aal1", "aal2")).toBe(false);
    expect(needsMfaEnrollment("aal2", "aal2")).toBe(false);
    expect(needsMfaEnrollment("aal2", "aal1")).toBe(false);
    expect(needsMfaEnrollment(null, null)).toBe(false);
    expect(needsMfaEnrollment(undefined, undefined)).toBe(false);
    expect(needsMfaEnrollment("aal1", null)).toBe(false);
    expect(needsMfaEnrollment(null, "aal1")).toBe(false);
  });
});

describe("verifiedTotpFactor", () => {
  it("finds the verified TOTP factor and ignores the rest", () => {
    const factors = [
      { id: "a", factor_type: "totp", status: "unverified" },
      { id: "b", factor_type: "phone", status: "verified" },
      { id: "c", factor_type: "totp", status: "verified" },
    ];
    expect(verifiedTotpFactor(factors)?.id).toBe("c");
    expect(verifiedTotpFactor([])).toBeUndefined();
  });
});
