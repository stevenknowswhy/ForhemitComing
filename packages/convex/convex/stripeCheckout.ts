// Stripe Checkout for the Self Guided Transition Service ($3,000 one-time).
// Spec: STRIPE-CHECKOUT-SPEC-2026-11-18.md (Stefano ruled the integrated route
// over a Payment Link stopgap, 2026-11-18).
//
// Ruled flow honoured: payment comes ONLY after approval — prequalify →
// Company Fit → application → approval → payment → onboarding. Nothing public
// links here; the applicant reaches the session through the site route
// /pay/<recordId>, which the approval email / portal stage links to.
//
// One selfServicePayments record per approved application. The record is
// created at approval time by createPaymentRecord (internal — called by the
// admin/approval step; the merge-time proof creates a test record the same
// way). createOrReuseSession mints a Stripe Checkout Session bound to the
// record (metadata carries the record ID), or reuses the still-open one;
// expired sessions are re-minted on revisit; a paid record never mints again.
// The webhook (http.ts, POST /stripe-webhook, signature-verified there) calls
// markPaid / markSessionExpired.
//
// Env (Convex): STRIPE_SECRET_KEY, STRIPE_PRICE_SELF_SERVICE. While either is
// unset, session creation reports "not_configured" and nothing is charged —
// the PR is safe to deploy before the keys are placed at merge time.
//
// Guardrails: the amount comes from the Stripe price object, never from
// client-supplied data. A record is marked paid only after
// verifyAndMarkPaid re-reads the session from Stripe and confirms it is
// paid, for exactly the configured price amount and currency, bound to
// the record (F5). Session creation carries an idempotency key derived
// from the record state, so retries cannot mint a second payable
// session (F6). markPaid is idempotent — a duplicate
// checkout.session.completed changes nothing and does not re-notify. Logs
// carry amounts, record IDs, and event types only — never card or payer
// details (Stripe holds those; this code never sees them).

import { v } from "convex/values";
import {
  action,
  internalAction,
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";
import { internal } from "./_generated/api";
import { ADMIN_EMAIL, sendAndLogEmail } from "./emailCore";
import { requireAdmin } from "./lib/requireAdmin";
import {
  checkoutIdempotencyKey,
  verifyPaidSession,
} from "./lib/stripePaymentVerification";

// Success/cancel land on the production site (the pay flow is exercised on
// production; the merge-time proof runs there end-to-end).
const SITE_URL = "https://www.forhemit.com";
const SERVICE_NAME = "Self Guided Transition Service";

/** Admin-guarded list of all Self Guided payment records (newest first). */
export const adminList = query({
  args: {
    limit: v.optional(v.number()),
    adminToken: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.adminToken);
    return await ctx.db
      .query("selfServicePayments")
      .order("desc")
      .take(args.limit ?? 200);
  },
});

/** Admin-guarded creation of a Self Guided payment record for an approved applicant. */
export const adminCreatePaymentRecord = mutation({
  args: {
    companyName: v.string(),
    applicantEmail: v.string(),
    adminToken: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx, args.adminToken);
    const companyName = args.companyName.trim();
    const applicantEmail = args.applicantEmail.trim().toLowerCase();
    if (!companyName || !applicantEmail) {
      throw new Error("Company name and applicant email are required");
    }
    const now = Date.now();
    const id = await ctx.db.insert("selfServicePayments", {
      companyName,
      applicantEmail,
      status: "awaiting_payment",
      createdAt: now,
      updatedAt: now,
    });
    console.log("stripeCheckout: admin payment record created", id);
    return id;
  },
});

/**
 * Admin-guarded action to email a Self Guided ($3,000) approval & payment link
 * to an approved applicant via Resend (sendAndLogEmail).
 */
export const adminSendPaymentLinkEmail = action({
  args: {
    paymentId: v.id("selfServicePayments"),
    adminToken: v.optional(v.string()),
  },
  handler: async (
    ctx,
    args,
  ): Promise<{ ok: boolean; error?: string }> => {
    await requireAdmin(ctx, args.adminToken);
    const record = await ctx.runQuery(
      internal.stripeCheckout.getPaymentRecord,
      { paymentId: args.paymentId },
    );
    if (!record) return { ok: false, error: "Payment record not found." };
    if (record.status === "paid") {
      return { ok: false, error: "This record is already marked paid." };
    }

    const payUrl = `${SITE_URL}/pay/${record._id}`;
    const subject = `Your ${SERVICE_NAME} payment link — ${record.companyName}`;
    const text = [
      `Your ${SERVICE_NAME} application for ${record.companyName} has been approved.`,
      "",
      "Complete your one-time $3,000 fixed-fee payment here:",
      payUrl,
      "",
      "What this covers: 120-Day Roadmap, partner referrals, financing help, document organization, and closing checklist.",
      "Terms: Full refund before roadmap delivery and for 14 days after; the full $3,000 credits toward Custom Services if started within 12 months.",
      "",
      "Questions? Reply to this email or call (510) 405-4330.",
      "",
      "Forhemit PBC",
    ].join("\n");

    const html = `
      <div style="font-family: 'Source Sans 3', Arial, sans-serif; color: #22302a; max-width: 560px; line-height: 1.6;">
        <p style="font-weight: 600; letter-spacing: 0.14em; font-size: 13px; color: #274434;">FORHEMIT</p>
        <p>Your <strong>${SERVICE_NAME}</strong> application for <strong>${record.companyName}</strong> has been approved.</p>
        <p>Complete your one-time <strong>$3,000</strong> fixed-fee payment using your company&rsquo;s dedicated link:</p>
        <p style="margin: 24px 0;">
          <a href="${payUrl}" style="display: inline-block; background: #274434; color: #ffffff; padding: 12px 22px; border-radius: 999px; text-decoration: none; font-weight: 600;">
            Complete payment ($3,000)
          </a>
        </p>
        <p style="font-size: 14px; color: #55645a;">
          Includes the 120-Day Roadmap, partner referrals, financing help, document organization, and closing checklist.
          Full refund before roadmap delivery and for 14 days after; the full $3,000 credits toward Custom Services if started within 12 months.
        </p>
        <p style="font-size: 14px; color: #55645a;">
          Questions? Reply to this email or call (510) 405-4330.
        </p>
      </div>
    `.trim();

    const result = await sendAndLogEmail(
      ctx,
      {
        to: record.applicantEmail,
        subject,
        html,
        text,
        replyTo: ADMIN_EMAIL,
      },
      { templateId: "self-service-payment-link" },
    );

    if (!result.success) {
      return { ok: false, error: result.error || "Email delivery failed." };
    }
    return { ok: true };
  },
});

/** Create the payment record for an approved application. Internal only. */
export const createPaymentRecord = internalMutation({
  args: {
    companyName: v.string(),
    applicantEmail: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const id = await ctx.db.insert("selfServicePayments", {
      companyName: args.companyName,
      applicantEmail: args.applicantEmail,
      status: "awaiting_payment",
      createdAt: now,
      updatedAt: now,
    });
    console.log("stripeCheckout: payment record created", id);
    return id;
  },
});

export const getPaymentRecord = internalQuery({
  args: { paymentId: v.id("selfServicePayments") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.paymentId);
  },
});

export const getPaymentBySession = internalQuery({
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

/** Store the minted session on the record. Never touches a paid record. */
export const attachSession = internalMutation({
  args: {
    paymentId: v.id("selfServicePayments"),
    sessionId: v.string(),
    expiresAt: v.number(),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.paymentId);
    if (!record || record.status === "paid") return;
    await ctx.db.patch(args.paymentId, {
      stripeSessionId: args.sessionId,
      stripeSessionExpiresAt: args.expiresAt,
      updatedAt: Date.now(),
    });
  },
});

/**
 * Mark a record paid from a signature-verified checkout.session.completed.
 * Idempotent: a duplicate event for an already-paid record changes nothing
 * and reports alreadyPaid so the caller does not notify twice.
 */
export const markPaid = internalMutation({
  args: {
    paymentId: v.id("selfServicePayments"),
    sessionId: v.string(),
    paymentIntent: v.optional(v.string()),
    amountTotal: v.optional(v.number()),
    currency: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.paymentId);
    if (!record) return { ok: false, alreadyPaid: false };
    if (record.status === "paid") {
      console.log(
        "stripeCheckout: duplicate completed event ignored",
        args.paymentId,
        args.sessionId,
      );
      return { ok: true, alreadyPaid: true };
    }
    await ctx.db.patch(args.paymentId, {
      status: "paid",
      stripeSessionId: args.sessionId,
      stripePaymentIntent: args.paymentIntent,
      amountTotal: args.amountTotal,
      currency: args.currency,
      paidAt: Date.now(),
      updatedAt: Date.now(),
    });
    console.log(
      "stripeCheckout: record marked paid",
      args.paymentId,
      args.amountTotal,
      args.currency,
    );
    return { ok: true, alreadyPaid: false };
  },
});

/**
 * Verify a completed checkout session against Stripe itself, then mark
 * the bound record paid (F5). The webhook event is only a pointer: the
 * session is re-read from the Stripe API and the configured price is
 * fetched, and markPaid runs only when verifyPaidSession accepts the
 * pair (payment_status "paid", exact amount and currency, bound to this
 * record). A completed-but-unpaid session (delayed payment methods)
 * fails verification here; Stripe settles it later and sends
 * checkout.session.async_payment_succeeded, which takes the same path.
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
    const price = await priceResp.json();

    const verdict = verifyPaidSession(session, price, args.paymentId);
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
      return { ok: false, alreadyPaid: false, reason: verdict.reason };
    }

    return await ctx.runMutation(internal.stripeCheckout.markPaid, {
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
  },
});

/** State hygiene for checkout.session.expired: the stored session is dead. */
export const markSessionExpired = internalMutation({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const record = await ctx.db
      .query("selfServicePayments")
      .withIndex("by_stripeSessionId", (q) =>
        q.eq("stripeSessionId", args.sessionId),
      )
      .unique();
    if (!record || record.status === "paid") return;
    await ctx.db.patch(record._id, {
      stripeSessionExpiresAt: 0,
      updatedAt: Date.now(),
    });
    console.log("stripeCheckout: session expired", record._id, args.sessionId);
  },
});

/**
 * Admin notification for a received payment, through the existing email path
 * (sendAndLogEmail sends via Resend and logs to emailEvents — reused, not
 * duplicated). Called by the webhook only for a newly-paid record.
 */
export const notifyPaymentReceived = internalAction({
  args: { paymentId: v.id("selfServicePayments") },
  handler: async (ctx, args) => {
    const record = await ctx.runQuery(
      internal.stripeCheckout.getPaymentRecord,
      { paymentId: args.paymentId },
    );
    if (!record || record.status !== "paid") return { sent: false };
    const amount =
      record.amountTotal !== undefined
        ? `$${(record.amountTotal / 100).toFixed(2)} ${(record.currency ?? "usd").toUpperCase()}`
        : "$3,000.00 USD";
    const subject = `${SERVICE_NAME} paid — ${record.companyName}`;
    const lines = [
      `Company: ${record.companyName}`,
      `Applicant: ${record.applicantEmail}`,
      `Amount: ${amount}`,
      `Payment record: ${record._id}`,
      `Stripe session: ${record.stripeSessionId ?? "—"}`,
      `Payment intent: ${record.stripePaymentIntent ?? "—"}`,
      "",
      "The record is marked paid and the onboarding stage can advance.",
    ];
    const result = await sendAndLogEmail(
      ctx,
      {
        to: ADMIN_EMAIL,
        subject,
        html: `<p>${lines.slice(0, 6).join("<br/>")}</p><p>The record is marked paid and the onboarding stage can advance.</p>`,
        text: lines.join("\n"),
      },
      { templateId: "self-service-payment" },
    );
    return { sent: result.success };
  },
});

type SessionResult =
  | { status: "open"; url: string }
  | { status: "paid" }
  | { status: "not_configured" }
  | { status: "not_found" }
  | { status: "error" };

/**
 * Mint or reuse the Checkout Session for an approved, unpaid record.
 * Called server-side by the site's /pay/<recordId> route. The amount always
 * comes from the Stripe price object (STRIPE_PRICE_SELF_SERVICE) — nothing
 * client-supplied influences it.
 */
export const createOrReuseSession = action({
  args: { paymentId: v.id("selfServicePayments") },
  handler: async (ctx, args): Promise<SessionResult> => {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    const priceId = process.env.STRIPE_PRICE_SELF_SERVICE;
    if (!secretKey || !priceId) return { status: "not_configured" };

    const record = await ctx.runQuery(
      internal.stripeCheckout.getPaymentRecord,
      { paymentId: args.paymentId },
    );
    if (!record) return { status: "not_found" };
    if (record.status === "paid") return { status: "paid" };

    const authHeaders = { Authorization: "Bearer " + secretKey };

    // Reuse the stored session while Stripe says it is still open.
    if (record.stripeSessionId) {
      try {
        const resp = await fetch(
          `https://api.stripe.com/v1/checkout/sessions/${record.stripeSessionId}`,
          { headers: authHeaders },
        );
        if (resp.ok) {
          const session = await resp.json();
          if (session.payment_status === "paid" || session.status === "complete") {
            return { status: "paid" };
          }
          if (session.status === "open" && session.url) {
            return { status: "open", url: session.url };
          }
          // expired — fall through and mint a fresh session.
        }
      } catch {
        // Retrieval failed; minting a fresh session is safe (the old one,
        // if still open, simply goes unused and expires on its own).
      }
    }

    const form = new URLSearchParams();
    form.set("mode", "payment");
    form.set("line_items[0][price]", priceId);
    form.set("line_items[0][quantity]", "1");
    form.set(
      "success_url",
      `${SITE_URL}/payment/success?payment=${args.paymentId}`,
    );
    form.set(
      "cancel_url",
      `${SITE_URL}/payment/cancel?payment=${args.paymentId}`,
    );
    form.set("client_reference_id", args.paymentId);
    form.set("metadata[convex_payment_id]", args.paymentId);
    form.set("payment_intent_data[metadata][convex_payment_id]", args.paymentId);

    const resp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        ...authHeaders,
        "Content-Type": "application/x-www-form-urlencoded",
        // F6: retries or concurrent calls that read the same record
        // state send the same key, so Stripe returns the one session
        // instead of minting a second payable session.
        "Idempotency-Key": checkoutIdempotencyKey(
          args.paymentId,
          record.updatedAt,
        ),
      },
      body: form.toString(),
    });
    if (!resp.ok) {
      console.error(
        "stripeCheckout: session creation failed",
        resp.status,
        args.paymentId,
      );
      return { status: "error" };
    }
    const session = await resp.json();
    await ctx.runMutation(internal.stripeCheckout.attachSession, {
      paymentId: args.paymentId,
      sessionId: session.id,
      expiresAt: session.expires_at ?? 0,
    });
    console.log("stripeCheckout: session minted", args.paymentId, session.id);
    return { status: "open", url: session.url };
  },
});

/**
 * Server-side analytics identity attach (2026-12-13). The payer's
 * browser calls this from the payment success page with its consent
 * choice and anonymous PostHog distinct ID, so the Stripe webhook's
 * delayed report can send payment_completed server-side under the
 * same anonymous identity the visitor browsed with. The payment
 * record ID in the emailed link is the capability, the same trust
 * model as the /pay page itself. Only consent + an anonymous ID are
 * stored — never personal data. If the record is already paid, this
 * also triggers the (claim-guarded) report.
 */
export const attachAnalyticsIdentity = mutation({
  args: {
    paymentId: v.id("selfServicePayments"),
    consent: v.string(),
    distinctId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.paymentId);
    if (!record) return { ok: false };
    if (args.consent === "granted" && args.distinctId) {
      await ctx.db.patch(args.paymentId, {
        analyticsConsent: "granted",
        posthogDistinctId: args.distinctId,
        updatedAt: Date.now(),
      });
      if (record.status === "paid" && !record.analyticsReportedAt) {
        await ctx.scheduler.runAfter(
          0,
          internal.analyticsEvents.reportPaymentCompleted,
          { paymentId: args.paymentId },
        );
      }
    }
    return { ok: true };
  },
});
