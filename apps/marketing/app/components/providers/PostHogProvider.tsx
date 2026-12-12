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
	stripSensitiveProperties,
} from "@/lib/analytics/posthog";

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
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();

	useEffect(() => {
		const config = getPostHogConfig();
		if (!config || typeof window === "undefined") return;

		if (!posthogInitialized) {
			posthogInitialized = true;
			posthog.init(config.key, {
				api_host: config.host,
				capture_pageview: "history_change",
				capture_pageleave: true,
				autocapture: false,
				person_profiles: "identified_only",
				respect_dnt: true,
				session_recording: {
					maskAllInputs: true,
					maskTextSelector: "[data-ph-mask]",
				},
			});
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
	}, []);

	useEffect(() => {
		if (!posthogInitialized || !pathname) return;
		if (isRecordingBlockedPath(pathname)) {
			posthog.stopSessionRecording();
		} else {
			posthog.startSessionRecording();
		}
	}, [pathname]);

	return <>{children}</>;
}
