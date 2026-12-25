import { describe, expect, it } from "vitest";
import {
  checkoutIdempotencyKey,
  verifyPaidSession,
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
  it("accepts a paid session at the exact price amount and currency", () => {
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

  it("accepts a currency match regardless of case", () => {
    expect(
      verifyPaidSession(paidSession({ currency: "USD" }), PRICE, PAYMENT_ID),
    ).toEqual({ ok: true });
  });
});

describe("checkoutIdempotencyKey (F6)", () => {
  it("is stable for the same record state, so retries share one key", () => {
    expect(checkoutIdempotencyKey(PAYMENT_ID, 1700000000000)).toBe(
      checkoutIdempotencyKey(PAYMENT_ID, 1700000000000),
    );
  });

  it("changes when the record state changes, so a re-mint gets a fresh key", () => {
    expect(checkoutIdempotencyKey(PAYMENT_ID, 1700000000000)).not.toBe(
      checkoutIdempotencyKey(PAYMENT_ID, 1700000001000),
    );
  });

  it("differs between payment records", () => {
    expect(checkoutIdempotencyKey(PAYMENT_ID, 1700000000000)).not.toBe(
      checkoutIdempotencyKey("other-record", 1700000000000),
    );
  });
});
