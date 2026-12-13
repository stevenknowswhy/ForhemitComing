"use client";

import { useEffect, useRef } from "react";
import { useMutation } from "convex/react";
import { track } from "@vercel/analytics";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import {
	getAnalyticsIdentity,
	POSTHOG_READY_EVENT,
} from "@/lib/analytics/posthog";

/**
 * W8 funnel: Stripe sends the applicant to /payment/success only after a
 * completed payment (the record itself is marked paid by the webhook).
 *
 * payment_completed is reported SERVER-SIDE (2026-12-13): the Stripe
 * webhook schedules the PostHog report, and this component attaches
 * the payer's analytics identity (consent choice + anonymous PostHog
 * distinct ID, read from the ?payment= link parameter) to the payment
 * record so the server report joins the same anonymous visitor.
 * Without granted consent nothing is attached and nothing is sent.
 * The Vercel track below stays as the cookieless cross-check.
 */
export function TrackPaymentCompleted() {
	const attachIdentity = useMutation(api.stripeCheckout.attachAnalyticsIdentity);
	const vercelTrackedRef = useRef(false);
	const attachedRef = useRef(false);
	const inFlightRef = useRef(false);

	useEffect(() => {
		if (!vercelTrackedRef.current) {
			vercelTrackedRef.current = true;
			track("payment_completed");
		}
		const tryAttach = () => {
			if (attachedRef.current || inFlightRef.current) return;
			const paymentId = new URLSearchParams(window.location.search).get(
				"payment",
			);
			if (!paymentId) return;
			const identity = getAnalyticsIdentity();
			if (identity.consent !== "granted" || !identity.distinctId) return;
			inFlightRef.current = true;
			attachIdentity({
				paymentId: paymentId as Id<"selfServicePayments">,
				consent: "granted",
				distinctId: identity.distinctId,
			})
				.then(() => {
					attachedRef.current = true;
				})
				.catch(() => {
					// The webhook's delayed report is the backstop; leave
					// attachedRef false so a later POSTHOG_READY_EVENT can retry.
				})
				.finally(() => {
					inFlightRef.current = false;
				});
		};
		window.addEventListener(POSTHOG_READY_EVENT, tryAttach);
		tryAttach();
		return () => window.removeEventListener(POSTHOG_READY_EVENT, tryAttach);
		// attachIdentity is stable (Convex useMutation); run once.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	return null;
}
