"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
	ANALYTICS_EVENT_NAME,
	type AnalyticsEventDetail,
} from "@forhemit/shared/lib/analytics";
import {
	isRecordingBlockedPath,
	stripSensitiveProperties,
} from "@/lib/analytics/posthog";
import { getThirdPartyConfig } from "@/lib/analytics/thirdParty";
import { useConsentChoice } from "@/lib/analytics/useConsent";

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
		// dataLayer is declared in lib/analytics/highIntent.ts
		fbq?: (...args: unknown[]) => void;
		_fbq?: unknown;
	}
}

let gaLoaded = false;
let pixelLoaded = false;
let gaConsentGranted = false;
let pixelConsentGranted = false;

function loadScript(src: string) {
	const script = document.createElement("script");
	script.src = src;
	script.async = true;
	document.head.appendChild(script);
}

function loadGoogleAnalytics(measurementId: string) {
	if (gaLoaded) {
		if (!gaConsentGranted) {
			window.gtag?.("consent", "update", {
				analytics_storage: "granted",
				ad_storage: "granted",
			});
			gaConsentGranted = true;
		}
		return;
	}
	gaLoaded = true;
	gaConsentGranted = true;
	loadScript(
		`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`,
	);
	window.dataLayer = window.dataLayer ?? [];
	window.gtag =
		window.gtag ??
		function gtag(...args: unknown[]) {
			// gtag's queue entries are argument lists, not records; the
			// shared dataLayer type predates this use, so cast the entry.
			window.dataLayer?.push(args as unknown as Record<string, unknown>);
		};
	window.gtag("js", new Date());
	// Pageviews are sent manually below so SPA route changes count too.
	window.gtag("config", measurementId, {
		send_page_view: false,
		anonymize_ip: true,
	});
}

function loadMetaPixel(pixelId: string) {
	if (pixelLoaded) {
		if (!pixelConsentGranted) {
			window.fbq?.("consent", "grant");
			pixelConsentGranted = true;
		}
		return;
	}
	pixelLoaded = true;
	pixelConsentGranted = true;
	/* Meta Pixel base snippet (official), condensed: installs the fbq
	 * queue, loads fbevents.js, then initialises this pixel. PageView
	 * is sent manually below so SPA route changes count too. */
	if (!window.fbq) {
		const fbq = function (...args: unknown[]) {
			const queue = (
				fbq as unknown as {
					queue: unknown[];
					callMethod?: (...a: unknown[]) => void;
				}
			);
			if (queue.callMethod) queue.callMethod(...args);
			else queue.queue.push(args);
		} as unknown as NonNullable<Window["fbq"]> & {
			queue: unknown[];
			loaded: boolean;
			version: string;
		};
		fbq.queue = [];
		fbq.loaded = true;
		fbq.version = "2.0";
		window.fbq = fbq;
		window._fbq = fbq;
		loadScript("https://connect.facebook.net/en_US/fbevents.js");
	}
	window.fbq("init", pixelId);
}

/**
 * Google Analytics 4 + Meta Pixel for the public marketing site.
 *
 * Consent-gated (Stefano, 2026-12-12): neither script is even loaded
 * until the visitor accepts analytics in the consent banner, and if
 * they later reject, GA consent mode is set to denied and the pixel
 * consent is revoked (re-granting both if accepted again). Scripts,
 * pageviews, and custom events are all suppressed on private
 * portal/admin/login/payment routes and wired cleanly across SPA
 * navigations.
 */
export function ThirdPartyAnalytics() {
	const choice = useConsentChoice();
	const pathname = usePathname();
	const config = getThirdPartyConfig();

	useEffect(() => {
		if (choice !== "granted") {
			if (choice === "denied") {
				window.gtag?.("consent", "update", {
					analytics_storage: "denied",
					ad_storage: "denied",
				});
				window.fbq?.("consent", "revoke");
				gaConsentGranted = false;
				pixelConsentGranted = false;
			}
			return;
		}
		if (!pathname || isRecordingBlockedPath(pathname)) {
			return;
		}
		if (config.gaMeasurementId) loadGoogleAnalytics(config.gaMeasurementId);
		if (config.metaPixelId) loadMetaPixel(config.metaPixelId);
	}, [choice, pathname, config.gaMeasurementId, config.metaPixelId]);

	useEffect(() => {
		if (choice !== "granted" || !pathname || isRecordingBlockedPath(pathname)) {
			return;
		}
		window.gtag?.("event", "page_view", {
			page_path: pathname,
			page_location: window.location.href,
		});
		window.fbq?.("track", "PageView");
	}, [choice, pathname]);

	useEffect(() => {
		if (choice !== "granted" || !pathname || isRecordingBlockedPath(pathname)) {
			return;
		}
		const onEvent = (event: Event) => {
			const detail = (event as CustomEvent<AnalyticsEventDetail>).detail;
			if (!detail?.event) return;
			const properties = stripSensitiveProperties(detail.properties);
			window.gtag?.("event", detail.event, properties);
			window.fbq?.("trackCustom", detail.event, properties);
		};
		window.addEventListener(ANALYTICS_EVENT_NAME, onEvent);
		return () => window.removeEventListener(ANALYTICS_EVENT_NAME, onEvent);
	}, [choice, pathname]);

	return null;
}
