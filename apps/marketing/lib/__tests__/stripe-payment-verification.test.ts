import { describe, expect, it } from "vitest";
import {
  SELF_GUIDED_CHARGE,
  checkoutIdempotencyKey,
  sessionChargeMatches,
  sessionReuseDecision,
  verifyPaidSession,
  webhookStatusForVerification,
  type StripePriceLike,
  type StripeSessionLike,
} from "@forhemit/shared/lib/stripePaymentVerification";

const PRICE: StripePriceLike = { unit_amount: 300000, currency: "usd" };
const PAYMENT_ID = "j1234567890paymentrecord";

function paidSession(
  overrides: Partial<StripeSessionLike> = {},
): StripeSessionLike {
  return {
    id: "cs_test_123",
    payment_status: "paid",
    status: "complete",
    amount_total: 300000,
    currency: "usd",
    client_reference_id: PAYMENT_ID,
    metadata: { convex_payment_id: PAYMENT_ID },
    ...overrides,
  };
}

describe("verifyPaidSession (F5)", () => {
  it("accepts a paid session at the exact expected amount and currency", () => {
    expect(verifyPaidSession(paidSession(), PRICE, PAYMENT_ID)).toEqual({
      ok: true,
    });
  });

  it("rejects a completed session that is not yet paid (delayed payment method)", () => {
    expect(
      verifyPaidSession(
        paidSession({ payment_status: "unpaid" }),
        PRICE,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: false, reason: "not_paid" });
  });

  it("rejects a paid session for the wrong amount", () => {
    expect(
      verifyPaidSession(
        paidSession({ amount_total: 299999 }),
        PRICE,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: false, reason: "amount_mismatch" });
  });

  it("rejects a paid session in the wrong currency", () => {
    expect(
      verifyPaidSession(paidSession({ currency: "eur" }), PRICE, PAYMENT_ID),
    ).toEqual({ ok: false, reason: "currency_mismatch" });
  });

  it("rejects when the amount is missing from the session", () => {
    expect(
      verifyPaidSession(
        paidSession({ amount_total: null }),
        PRICE,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: false, reason: "incomplete_data" });
  });

  it("rejects when the session is bound to a different payment record", () => {
    expect(
      verifyPaidSession(
        paidSession({
          metadata: { convex_payment_id: "someone-else" },
          client_reference_id: "someone-else",
        }),
        PRICE,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: false, reason: "binding_mismatch" });
  });

  it("rejects when the session carries no binding at all", () => {
    expect(
      verifyPaidSession(
        paidSession({ metadata: {}, client_reference_id: null }),
        PRICE,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: false, reason: "binding_mismatch" });
  });

  it("accepts a currency match regardless of case", () => {
    expect(
      verifyPaidSession(paidSession({ currency: "USD" }), PRICE, PAYMENT_ID),
    ).toEqual({ ok: true });
  });

  it("verifies against the minted snapshot, not today's price: an old-price payment passes its own snapshot", () => {
    const snapshot: StripePriceLike = { unit_amount: 250000, currency: "usd" };
    expect(
      verifyPaidSession(
        paidSession({ amount_total: 250000 }),
        snapshot,
        PAYMENT_ID,
      ),
    ).toEqual({ ok: true });
  });
});

describe("sessionReuseDecision (F6/async)", () => {
  it("paid session is paid", () => {
    expect(sessionReuseDecision(paidSession())).toBe("paid");
  });

  it("open session is reused", () => {
    expect(
      sessionReuseDecision({ payment_status: "unpaid", status: "open" }),
    ).toBe("open");
  });

  it("completed but unpaid session is pending, never paid", () => {
    expect(
      sessionReuseDecision({ payment_status: "unpaid", status: "complete" }),
    ).toBe("pending");
  });

  it("expired session is dead and may be replaced", () => {
    expect(
      sessionReuseDecision({ payment_status: "unpaid", status: "expired" }),
    ).toBe("dead");
  });
});

describe("webhookStatusForVerification (F5 regression guard)", () => {
  it("verified payments are acknowledged", () => {
    expect(webhookStatusForVerification({ ok: true })).toBe(200);
  });

  it("transient failures get a 500 so Stripe retries", () => {
    for (const reason of [
      "session_unavailable",
      "price_unavailable",
      "not_configured",
    ]) {
      expect(webhookStatusForVerification({ ok: false, reason })).toBe(500);
    }
  });

  it("verification rejections get a 200: retrying can never make them pass", () => {
    for (const reason of [
      "not_paid",
      "amount_mismatch",
      "currency_mismatch",
      "binding_mismatch",
      "incomplete_data",
      "record_not_found",
    ]) {
      expect(webhookStatusForVerification({ ok: false, reason })).toBe(200);
    }
  });
});

describe("checkoutIdempotencyKey (F6)", () => {
  const key = (attempt: number, prev: string | null = null) =>
    checkoutIdempotencyKey(PAYMENT_ID, "price_123", prev, attempt);

  it("is stable for the same mint, so retries share one key", () => {
    expect(key(0)).toBe(key(0));
  });

  it("changes when the attempt counter is bumped after a Stripe 5xx", () => {
    expect(key(0)).not.toBe(key(1));
  });

  it("changes when it replaces a different previous session", () => {
    expect(key(0, "cs_old")).not.toBe(key(0, "cs_other"));
    expect(key(0, null)).not.toBe(key(0, "cs_old"));
  });

  it("differs between payment records and prices", () => {
    expect(key(0)).not.toBe(
      checkoutIdempotencyKey("other-record", "price_123", null, 0),
    );
    expect(key(0)).not.toBe(
      checkoutIdempotencyKey(PAYMENT_ID, "price_999", null, 0),
    );
  });
});

describe("failed payment followed by a retry (T3 re-pass scenario)", () => {
  it("the retry mints under a different key, so Stripe cannot replay the failed session", () => {
    // First mint: attempt 0, no previous session. The bank payment
    // fails; markSessionFailed clears the stored session AND bumps the
    // attempt counter to 1.
    const failedKey = checkoutIdempotencyKey(
      PAYMENT_ID,
      "price_123",
      null,
      0,
    );
    // Retry visit: stored session is gone, attempt is now 1. The key
    // must differ, or Stripe (which holds the old key for 24h+) would
    // return the failed session and strand the payer.
    const retryKey = checkoutIdempotencyKey(PAYMENT_ID, "price_123", null, 1);
    expect(retryKey).not.toBe(failedKey);
    // And the retry key is itself stable, so a double-clicked retry
    // still shares one session.
    expect(
      checkoutIdempotencyKey(PAYMENT_ID, "price_123", null, 1),
    ).toBe(retryKey);
  });

  it("a completed-but-unpaid session reads as pending, never paid, while it can still settle", () => {
    expect(
      sessionReuseDecision({ payment_status: "unpaid", status: "complete" }),
    ).toBe("pending");
  });
});

describe("sessionChargeMatches (mint-time price guard)", () => {
  it("accepts a session charging exactly the ruled Self Guided amount", () => {
    expect(
      sessionChargeMatches(
        { amount_total: 300000, currency: "usd" },
        SELF_GUIDED_CHARGE,
      ),
    ).toBe(true);
  });

  it("refuses a session created from a misconfigured price", () => {
    expect(
      sessionChargeMatches(
        { amount_total: 3000, currency: "usd" },
        SELF_GUIDED_CHARGE,
      ),
    ).toBe(false);
    expect(
      sessionChargeMatches(
        { amount_total: 300000, currency: "eur" },
        SELF_GUIDED_CHARGE,
      ),
    ).toBe(false);
    expect(
      sessionChargeMatches(
        { amount_total: null, currency: "usd" },
        SELF_GUIDED_CHARGE,
      ),
    ).toBe(false);
  });
});
