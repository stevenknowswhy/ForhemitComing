// Stripe payment verification and async failure handling for the Self
// Guided checkout (F5/F6). Split out of stripeCheckout.ts to keep both
// files under the repo's 800 line limit; the session and record
// mutations stay there, and the webhook (http.ts) calls the actions
// here.
//
// verifyAndMarkPaid is the only path that marks a record paid, and only
// after re-reading the session from Stripe. handleAsyncPaymentFailed
// clears a failed delayed payment's session and emails the admin.

import {
  internalAction,
  internalQuery,
} from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { ADMIN_EMAIL, sendAndLogEmail } from "./emailCore";
import { verifyPaidSession } from "./lib/stripePaymentVerification";

/**
 * Verify a completed checkout session against Stripe itself, then mark
 * the bound record paid (F5). The webhook event is only a pointer: the
 * session is re-read from the Stripe API and markPaid runs only when
 * verifyPaidSession accepts it (payment_status "paid", exact amount and
 * currency, bound to this record). The expected amount and currency are
 * the snapshot saved on the record when the session was minted, so a
 * later price change cannot silently reject a real payment; records
 * minted before snapshots existed fall back to the live price. A
 * completed-but-unpaid session (delayed payment methods) fails
 * verification here; Stripe settles it later and sends
 * checkout.session.async_payment_succeeded, which takes the same path.
 * A session Stripe reports as paid that fails verification, and a
 * payment arriving on a different session for an already-paid record,
 * both email the admin: real money moved, so a log line is not enough.
 */
export const verifyAndMarkPaid = internalAction({
  args: {
    paymentId: v.id("selfServicePayments"),
    sessionId: v.string(),
  },
  handler: async (
    ctx,
    args,
  ): Promise<{
    ok: boolean;
    alreadyPaid: boolean;
    reason?: string;
    sessionMismatch?: boolean;
  }> => {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    const priceId = process.env.STRIPE_PRICE_SELF_SERVICE;
    if (!secretKey || !priceId) {
      console.error(
        "stripeCheckout: verifyAndMarkPaid not configured",
        args.paymentId,
        args.sessionId,
      );
      return { ok: false, alreadyPaid: false, reason: "not_configured" };
    }
    const authHeaders = { Authorization: "Bearer " + secretKey };

    const record = await ctx.runQuery(
      internal.stripeCheckout.getPaymentRecord,
      { paymentId: args.paymentId },
    );
    if (!record) {
      return { ok: false, alreadyPaid: false, reason: "record_not_found" };
    }

    const sessionResp = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${args.sessionId}`,
      { headers: authHeaders },
    );
    if (!sessionResp.ok) {
      console.error(
        "stripeCheckout: session retrieval failed",
        sessionResp.status,
        args.paymentId,
        args.sessionId,
      );
      return { ok: false, alreadyPaid: false, reason: "session_unavailable" };
    }
    const session = await sessionResp.json();

    if (record.status === "paid") {
      // Duplicate delivery for a record already marked paid. An unpaid
      // session changes nothing and must not raise the double charge
      // alert; only a paid one can be a second charge.
      if (session.payment_status !== "paid") {
        return { ok: true, alreadyPaid: true };
      }
      // Skip the amount verdict (a price change since must not turn a
      // legitimate duplicate into a rejection alert) and let markPaid
      // sort out same-session duplicates from different-session
      // payments, which it flags as a mismatch for the alert below.
      const dup = await ctx.runMutation(internal.stripeCheckout.markPaid, {
        paymentId: args.paymentId,
        sessionId: session.id,
        paymentIntent:
          typeof session.payment_intent === "string"
            ? session.payment_intent
            : undefined,
        amountTotal:
          typeof session.amount_total === "number"
            ? session.amount_total
            : undefined,
        currency:
          typeof session.currency === "string" ? session.currency : undefined,
      });
      if (dup.sessionMismatch) {
        await sendAndLogEmail(
          ctx,
          {
            to: ADMIN_EMAIL,
            subject: `Second session paid an already-paid record — ${record.companyName}`,
            html: `<p>A payment record that is already marked paid received a verified payment from a <strong>different</strong> checkout session. This may be a double charge. Company: ${record.companyName}. Check both sessions in Stripe and refund the duplicate if both were charged.</p>`,
            text: [
              `A payment record that is already marked paid received a payment from a DIFFERENT checkout session. This may be a double charge.`,
              `Company: ${record.companyName}`,
              `Applicant: ${record.applicantEmail}`,
              `Payment record: ${args.paymentId}`,
              `Session on the record: ${record.stripeSessionId ?? "—"}`,
              `Paying session: ${args.sessionId}`,
              `Amount: ${session.amount_total} ${session.currency}`,
              "",
              "Check both sessions in Stripe and refund the duplicate if both were charged.",
            ].join("\n"),
            replyTo: ADMIN_EMAIL,
          },
          { templateId: "self-service-session-mismatch" },
        );
      }
      return dup;
    }

    let expected: { unit_amount?: number | null; currency?: string | null };
    if (
      typeof record.expectedAmountTotal === "number" &&
      record.expectedCurrency
    ) {
      expected = {
        unit_amount: record.expectedAmountTotal,
        currency: record.expectedCurrency,
      };
    } else {
      const priceResp = await fetch(
        `https://api.stripe.com/v1/prices/${priceId}`,
        { headers: authHeaders },
      );
      if (!priceResp.ok) {
        console.error(
          "stripeCheckout: price retrieval failed",
          priceResp.status,
          args.paymentId,
        );
        return { ok: false, alreadyPaid: false, reason: "price_unavailable" };
      }
      expected = await priceResp.json();
    }

    const verdict = verifyPaidSession(session, expected, args.paymentId);
    if (!verdict.ok) {
      console.error(
        "stripeCheckout: payment verification rejected",
        verdict.reason,
        args.paymentId,
        args.sessionId,
        session.payment_status,
        session.amount_total,
        session.currency,
      );
      if (session.payment_status === "paid") {
        await sendAndLogEmail(
          ctx,
          {
            to: ADMIN_EMAIL,
            subject: `Payment verification rejected — ${record.companyName}`,
            html: `<p>Stripe reports a <strong>paid</strong> checkout session that failed verification and was NOT recorded as paid. Company: ${record.companyName}. Reason: ${verdict.reason}. Reconcile this payment in Stripe by hand.</p>`,
            text: [
              `Stripe reports a PAID checkout session that failed verification and was NOT recorded as paid.`,
              `Company: ${record.companyName}`,
              `Applicant: ${record.applicantEmail}`,
              `Payment record: ${args.paymentId}`,
              `Stripe session: ${args.sessionId}`,
              `Reason: ${verdict.reason}`,
              `Amount on the session: ${session.amount_total} ${session.currency}`,
              "",
              "Reconcile this payment in Stripe by hand.",
            ].join("\n"),
            replyTo: ADMIN_EMAIL,
          },
          { templateId: "self-service-verification-rejected" },
        );
      }
      return { ok: false, alreadyPaid: false, reason: verdict.reason };
    }

    const result = await ctx.runMutation(internal.stripeCheckout.markPaid, {
      paymentId: args.paymentId,
      sessionId: session.id,
      paymentIntent:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : undefined,
      amountTotal:
        typeof session.amount_total === "number"
          ? session.amount_total
          : undefined,
      currency:
        typeof session.currency === "string" ? session.currency : undefined,
    });
    if (result.sessionMismatch) {
      await sendAndLogEmail(
        ctx,
        {
          to: ADMIN_EMAIL,
          subject: `Second session paid an already-paid record — ${record.companyName}`,
          html: `<p>A payment record that is already marked paid received a verified payment from a <strong>different</strong> checkout session. This may be a double charge. Company: ${record.companyName}. Check both sessions in Stripe and refund the duplicate if both were charged.</p>`,
          text: [
            `A payment record that is already marked paid received a verified payment from a DIFFERENT checkout session. This may be a double charge.`,
            `Company: ${record.companyName}`,
            `Applicant: ${record.applicantEmail}`,
            `Payment record: ${args.paymentId}`,
            `Session on the record: ${record.stripeSessionId ?? "—"}`,
            `Paying session: ${args.sessionId}`,
            `Amount: ${session.amount_total} ${session.currency}`,
            "",
            "Check both sessions in Stripe and refund the duplicate if both were charged.",
          ].join("\n"),
          replyTo: ADMIN_EMAIL,
        },
        { templateId: "self-service-session-mismatch" },
      );
    }
    return result;
  },
});

/**
 * Webhook entry for checkout.session.async_payment_failed: clear the
 * stored session (markSessionFailed) and email the admin, so a failed
 * bank payment is visible instead of silent. The payer is not emailed:
 * the pay page tells them the same link can be used to try again.
 */
export const handleAsyncPaymentFailed = internalAction({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const record = await ctx.runQuery(
      internal.stripeVerification.getPaymentRecordBySession,
      { sessionId: args.sessionId },
    );
    await ctx.runMutation(internal.stripeCheckout.markSessionFailed, {
      sessionId: args.sessionId,
    });
    if (record && record.status !== "paid") {
      await sendAndLogEmail(
        ctx,
        {
          to: ADMIN_EMAIL,
          subject: `Bank payment failed — ${record.companyName}`,
          html: `<p>A delayed (bank) payment failed for ${record.companyName}. The stored checkout session was cleared, so the payer can use the same payment link to try again.</p>`,
          text: [
            `A delayed (bank) payment failed.`,
            `Company: ${record.companyName}`,
            `Applicant: ${record.applicantEmail}`,
            `Payment record: ${record._id}`,
            `Stripe session: ${args.sessionId}`,
            "",
            "The stored session was cleared; the same payment link will mint a fresh session on the next visit.",
          ].join("\n"),
          replyTo: ADMIN_EMAIL,
        },
        { templateId: "self-service-payment-failed" },
      );
    }
  },
});

/** Look up a payment record by its stored Stripe session ID. */
export const getPaymentRecordBySession = internalQuery({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("selfServicePayments")
      .withIndex("by_stripeSessionId", (q) =>
        q.eq("stripeSessionId", args.sessionId),
      )
      .unique();
  },
});
