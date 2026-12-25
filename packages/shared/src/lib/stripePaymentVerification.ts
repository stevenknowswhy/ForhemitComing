/**
 * Stripe payment verification for the Self Guided checkout (F5/F6 fix,
 * reworked after T3's pass on PR #192).
 *
 * Canonical copy. Convex cannot resolve @forhemit/shared, so a mirrored
 * copy lives at packages/convex/convex/lib/stripePaymentVerification.ts
 * (same convention as phaseChartConfig). Keep the two in step; the tests
 * in apps/marketing/lib/__tests__/stripe-payment-verification.test.ts
 * exercise this canonical version.
 *
 * The rules:
 * - A checkout session may only mark a record paid when Stripe itself
 *   reports the session paid, for exactly the expected amount and
 *   currency, and bound to the expected payment record. The expected
 *   amount and currency are the snapshot saved on the record when the
 *   session was minted, not the price on the day the webhook lands: a
 *   price change must not silently reject a payment made under the old
 *   price. The binding ID is required, never optional, so the check
 *   cannot be skipped by leaving it out.
 * - A completed session is not enough on its own: with delayed payment
 *   methods a session completes while still unpaid, and only a later
 *   async_payment_succeeded settles it.
 * - Transient verification failures (Stripe unreachable, price
 *   unavailable, keys not configured) must be answered with a 500 so
 *   Stripe retries the webhook. A 200 would end the matter and lose a
 *   real payment. True verification rejections get a 200, because
 *   retrying can never make them pass.
 */

/**
 * The ruled Self Guided charge: USD 3,000, in cents. Session creation
 * refuses to hand a payer a session that charges anything else, which
 * is the only check that catches a misconfigured Stripe price: the
 * verification snapshot records whatever was charged, so it cannot.
 * If the ruled price ever changes, this constant changes with it.
 */
export const SELF_GUIDED_CHARGE = { amountTotal: 300000, currency: "usd" };

/** True when a session charges exactly the expected amount/currency. */
export function sessionChargeMatches(
  session: { amount_total?: number | null; currency?: string | null },
  expected: { amountTotal: number; currency: string },
): boolean {
  return (
    session.amount_total === expected.amountTotal &&
    typeof session.currency === "string" &&
    session.currency.toLowerCase() === expected.currency.toLowerCase()
  );
}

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
  expected: StripePriceLike,
  expectedPaymentId: string,
): PaidVerification {
  if (session.payment_status !== "paid") {
    return { ok: false, reason: "not_paid" };
  }
  if (
    typeof session.amount_total !== "number" ||
    typeof expected.unit_amount !== "number" ||
    !session.currency ||
    !expected.currency
  ) {
    return { ok: false, reason: "incomplete_data" };
  }
  if (session.amount_total !== expected.unit_amount) {
    return { ok: false, reason: "amount_mismatch" };
  }
  if (session.currency.toLowerCase() !== expected.currency.toLowerCase()) {
    return { ok: false, reason: "currency_mismatch" };
  }
  const boundId =
    session.metadata?.convex_payment_id ?? session.client_reference_id;
  if (boundId !== expectedPaymentId) {
    return { ok: false, reason: "binding_mismatch" };
  }
  return { ok: true };
}

/**
 * What to do with the record's stored session when the payer returns:
 * - "paid": Stripe says it is paid.
 * - "open": still payable, send the payer there.
 * - "pending": the session completed but the payment has not settled
 *   (delayed method processing, or failed and not yet cleared). Show a
 *   processing state; never call it paid, and never mint a second
 *   session while the first may still settle.
 * - "dead": expired or otherwise unusable; a fresh mint is safe.
 */
export type SessionReuseDecision = "paid" | "open" | "pending" | "dead";

export function sessionReuseDecision(
  session: StripeSessionLike,
): SessionReuseDecision {
  if (session.payment_status === "paid") return "paid";
  if (session.status === "open") return "open";
  if (session.status === "complete") return "pending";
  return "dead";
}

/** Verification failure reasons that are transient, not verdicts. */
export const TRANSIENT_VERIFICATION_REASONS: ReadonlySet<string> = new Set([
  "session_unavailable",
  "price_unavailable",
  "not_configured",
]);

/**
 * The HTTP status the webhook answers for a verification outcome.
 * Transient failures get a 500 so Stripe retries; everything else
 * (verified, duplicate, or a rejection that can never pass on retry)
 * gets a 200.
 */
export function webhookStatusForVerification(outcome: {
  ok: boolean;
  reason?: string;
}): 200 | 500 {
  if (outcome.ok) return 200;
  if (outcome.reason && TRANSIENT_VERIFICATION_REASONS.has(outcome.reason)) {
    return 500;
  }
  return 200;
}

/**
 * Idempotency key for Checkout Session creation (F6). Built from the
 * payment record, the price, the session it replaces, and a mint
 * attempt counter: retries of the same mint share one key, so Stripe
 * returns the one session instead of minting a second payable one. A
 * genuinely new mint (a new previous session, or the attempt counter
 * bumped after a Stripe 5xx) gets a fresh key, so a replayed error
 * cannot strand the customer. Record updatedAt is deliberately not
 * part of the key: unrelated updates change it and would split one
 * mint into two keys.
 */
export function checkoutIdempotencyKey(
  paymentId: string,
  priceId: string,
  previousSessionId: string | null,
  attempt: number,
): string {
  return `forhemit_checkout_${paymentId}_${priceId}_${previousSessionId ?? "none"}_${attempt}`;
}
