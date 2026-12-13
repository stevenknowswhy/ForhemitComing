import { v } from "convex/values";
import { internal } from "./_generated/api";
import { internalAction, internalMutation } from "./_generated/server";

/**
 * Server-side money-funnel events (Stefano, 2026-12-13).
 *
 * The two funnel steps that carry money — application_submitted and
 * payment_completed — are reported to PostHog from here, server to
 * server, so a visitor's browser blockers cannot lose them. The
 * browser-side events of the same names were removed when this
 * landed; these are now the only source for those two steps.
 *
 * Consent posture (same rule as the browser side): an event is sent
 * ONLY when the visitor granted analytics consent. The client passes
 * the consent choice and its anonymous PostHog distinct ID along with
 * the submission / payment flow; without both, nothing is sent.
 * Personal data is never sent: no names, emails, phones, or company
 * names — only the funnel step, its anonymous distinct ID, and
 * non-personal properties (intake path, amount, currency).
 *
 * The project token below is PostHog's public client key: it already
 * ships in the website's JavaScript bundle by design. The
 * POSTHOG_PROJECT_KEY env var overrides it if ever needed.
 */
const POSTHOG_CAPTURE_URL = "https://us.i.posthog.com/capture/";
const PUBLIC_PROJECT_TOKEN = "phc_yhfjyxpDF76K9MAhZthJf6Esb6ffSFAgbcknDyigN5zH";

async function capturePostHog(
  event: string,
  distinctId: string,
  properties: Record<string, unknown>,
): Promise<void> {
  const apiKey = process.env.POSTHOG_PROJECT_KEY ?? PUBLIC_PROJECT_TOKEN;
  try {
    const resp = await fetch(POSTHOG_CAPTURE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        event,
        distinct_id: distinctId,
        properties: { ...properties, $lib: "forhemit-server" },
      }),
    });
    if (!resp.ok) {
      console.error("analyticsEvents: PostHog capture failed", event, resp.status);
    }
  } catch (error) {
    // Analytics must never break the money flow: log and move on.
    console.error("analyticsEvents: PostHog capture error", event, error);
  }
}

/** Fired by contactSubmissions.submit (scheduled) for the intake flow. */
export const reportApplicationSubmitted = internalAction({
  args: {
    distinctId: v.string(),
    intakePath: v.string(),
  },
  handler: async (_ctx, args) => {
    await capturePostHog("application_submitted", args.distinctId, {
      intake_path: args.intakePath,
      reported_from: "server",
    });
  },
});

/**
 * Atomically claim the right to report a payment: exactly one caller
 * (the Stripe webhook's delayed report, or the success page's identity
 * attach) wins, so the event can never double-fire. Returns the data
 * to send when this caller won and reporting is allowed.
 */
export const claimPaymentReport = internalMutation({
  args: { paymentId: v.id("selfServicePayments") },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.paymentId);
    if (!record) return { shouldSend: false as const };
    if (record.status !== "paid") return { shouldSend: false as const };
    if (record.analyticsReportedAt) return { shouldSend: false as const };
    if (record.analyticsConsent !== "granted" || !record.posthogDistinctId) {
      return { shouldSend: false as const };
    }
    await ctx.db.patch(args.paymentId, { analyticsReportedAt: Date.now() });
    return {
      shouldSend: true as const,
      distinctId: record.posthogDistinctId,
      amountTotal: record.amountTotal,
      currency: record.currency,
    };
  },
});

/** Fired by the Stripe webhook (delayed) and by attachAnalyticsIdentity. */
export const reportPaymentCompleted = internalAction({
  args: { paymentId: v.id("selfServicePayments") },
  handler: async (ctx, args) => {
    const claim = await ctx.runMutation(
      internal.analyticsEvents.claimPaymentReport,
      { paymentId: args.paymentId },
    );
    if (!claim.shouldSend) return;
    await capturePostHog("payment_completed", claim.distinctId, {
      reported_from: "server",
      ...(typeof claim.amountTotal === "number"
        ? { amount_cents: claim.amountTotal, value: claim.amountTotal / 100 }
        : {}),
      ...(claim.currency ? { currency: claim.currency } : {}),
    });
  },
});
