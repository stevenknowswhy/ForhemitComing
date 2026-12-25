/**
 * Stripe payment verification for the Self Guided checkout (F5/F6 fix).
 *
 * Canonical copy. Convex cannot resolve @forhemit/shared, so a mirrored
 * copy lives at packages/convex/convex/lib/stripePaymentVerification.ts
 * (same convention as phaseChartConfig). Keep the two in step; the tests
 * in apps/marketing/lib/__tests__/stripe-payment-verification.test.ts
 * exercise this canonical version.
 *
 * The rule: a checkout session may only mark a record paid when Stripe
 * itself reports the session paid, for exactly the configured price's
 * amount and currency, and bound to the expected payment record. A
 * completed session is not enough on its own: with delayed payment
 * methods a session completes while still unpaid, and only a later
 * async_payment_succeeded settles it.
 */

export interface StripeSessionLike {
  id?: string;
  payment_status?: string;
  status?: string;
  amount_total?: number | null;
  currency?: string | null;
  client_reference_id?: string | null;
  metadata?: Record<string, string> | null;
  payment_intent?: string | { id?: string } | null;
}

export interface StripePriceLike {
  unit_amount?: number | null;
  currency?: string | null;
}

export type PaidVerificationFailure =
  | "not_paid"
  | "incomplete_data"
  | "amount_mismatch"
  | "currency_mismatch"
  | "binding_mismatch";

export type PaidVerification =
  | { ok: true }
  | { ok: false; reason: PaidVerificationFailure };

export function verifyPaidSession(
  session: StripeSessionLike,
  price: StripePriceLike,
  expectedPaymentId?: string,
): PaidVerification {
  if (session.payment_status !== "paid") {
    return { ok: false, reason: "not_paid" };
  }
  if (
    typeof session.amount_total !== "number" ||
    typeof price.unit_amount !== "number" ||
    !session.currency ||
    !price.currency
  ) {
    return { ok: false, reason: "incomplete_data" };
  }
  if (session.amount_total !== price.unit_amount) {
    return { ok: false, reason: "amount_mismatch" };
  }
  if (session.currency.toLowerCase() !== price.currency.toLowerCase()) {
    return { ok: false, reason: "currency_mismatch" };
  }
  if (expectedPaymentId) {
    const boundId =
      session.metadata?.convex_payment_id ?? session.client_reference_id;
    if (boundId !== expectedPaymentId) {
      return { ok: false, reason: "binding_mismatch" };
    }
  }
  return { ok: true };
}

/**
 * Idempotency key for Checkout Session creation (F6). Derived from the
 * payment record's state at mint time: concurrent or retried calls that
 * read the same record state send the same key, so Stripe returns the
 * one session instead of minting a second payable session. Once the
 * session is attached (or expires), the record's updatedAt changes, so
 * a genuinely new mint gets a fresh key.
 */
export function checkoutIdempotencyKey(
  paymentId: string,
  recordUpdatedAt: number,
): string {
  return `forhemit_checkout_${paymentId}_${recordUpdatedAt}`;
}
