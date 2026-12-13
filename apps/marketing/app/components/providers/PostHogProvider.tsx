"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import {
	ANALYTICS_EVENT_NAME,
	type AnalyticsEventDetail,
} from "@forhemit/shared/lib/analytics";
import {
	getPostHogConfig,
	isRecordingBlockedPath,
	POSTHOG_READY_EVENT,
	POSTHOG_UI_HOST,
	stripSensitiveProperties,
} from "@/lib/analytics/posthog";
import { useConsentChoice } from "@/lib/analytics/useConsent";

let posthogInitialized = false;

/**
 * PostHog for the public marketing site.
 *
 * - No-ops entirely when NEXT_PUBLIC_POSTHOG_KEY is not set, so preview
 *   and local builds never send events anywhere.
 * - Captures pageviews (on history change) plus every explicit event the
 *   shared analytics bus emits (`forhemit:analytics`), with personal data
 *   stripped first. That includes the high-intent events in
 *   lib/analytics/highIntent.ts, which dispatch the same bus event.
 * - Session replay masks all inputs, and recording is stopped on portal,
 *   admin, login, and payment routes. Autocapture is off: nothing is
 *   captured that was not explicitly named by a caller.
 * - Consent-gated (Stefano, 2026-12-12): PostHog is not initialised
 *   until the visitor accepts analytics in the consent banner, and a
 *   later rejection opts out and resets the anonymous identity.
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const consent = useConsentChoice();

	useEffect(() => {
		if (consent === "denied" && posthogInitialized) {
			posthog.opt_out_capturing();
			posthog.reset();
			return;
		}
		if (consent !== "granted") return;
		const config = getPostHogConfig();
		if (!config || typeof window === "undefined") return;

		if (posthogInitialized && posthog.has_opted_out_capturing()) {
			posthog.opt_in_capturing();
			window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
		}

		if (!posthogInitialized) {
			posthogInitialized = true;
			posthog.init(config.key, {
				api_host: config.host,
				ui_host: POSTHOG_UI_HOST,
				capture_pageview: "history_change",
				capture_pageleave: true,
				autocapture: false,
				person_profiles: "identified_only",
				respect_dnt: true,
				disable_session_recording: isRecordingBlockedPath(pathname ?? ""),
				session_recording: {
					maskAllInputs: true,
					maskTextSelector: "[data-ph-mask]",
				},
				loaded: () => {
					window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
				},
			});
			window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
		}

		const onAnalyticsEvent = (raw: Event) => {
			const detail = (raw as CustomEvent<AnalyticsEventDetail>).detail;
			if (!detail?.event) return;
			posthog.capture(
				detail.event,
				stripSensitiveProperties(detail.properties),
			);
		};
		window.addEventListener(ANALYTICS_EVENT_NAME, onAnalyticsEvent);
		return () =>
			window.removeEventListener(ANALYTICS_EVENT_NAME, onAnalyticsEvent);
	}, [consent]);

	useEffect(() => {
		if (!posthogInitialized || !pathname) return;
		if (consent !== "granted" || isRecordingBlockedPath(pathname)) {
			posthog.stopSessionRecording();
		} else {
			posthog.startSessionRecording();
		}
	}, [consent, pathname]);

	return <>{children}</>;
}
