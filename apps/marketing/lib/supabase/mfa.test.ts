// @vitest-environment node

import { describe, expect, it } from "vitest";
import { needsMfaChallenge, verifiedTotpFactor } from "./mfa";

describe("needsMfaChallenge", () => {
  it("is true only when a verified factor exists but the session is aal1", () => {
    expect(needsMfaChallenge("aal1", "aal2")).toBe(true);
    expect(needsMfaChallenge("aal2", "aal2")).toBe(false);
    expect(needsMfaChallenge("aal1", "aal1")).toBe(false);
    expect(needsMfaChallenge(null, null)).toBe(false);
    expect(needsMfaChallenge(undefined, "aal2")).toBe(false);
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
