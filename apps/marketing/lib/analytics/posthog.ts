/**
 * PostHog forwarding rules for the marketing site.
 *
 * Privacy posture (deliberate, do not loosen without a ruling):
 * - Anonymous visitors only: PostHog person profiles are created for
 *   identified users only, and this site never calls identify().
 * - Personal data is stripped before capture, even if a caller passes it
 *   by mistake (see SENSITIVE_KEYS).
 * - Session replay masks every input, and recording is stopped entirely
 *   on portal, admin, login, and payment routes (see isRecordingBlockedPath).
 * - Autocapture stays OFF in the provider: only pageviews and the explicit
 *   events emitted through the shared analytics bus are captured, so no
 *   element text from intake forms can leak into an event.
 */

import posthog from "posthog-js";
import { getConsentChoice } from "./consent";

/** Property keys that must never reach PostHog. Matched case-insensitively. */
const SENSITIVE_KEYS = new Set([
	"email",
	"e-mail",
	"name",
	"first_name",
	"last_name",
	"full_name",
	"phone",
	"phone_number",
	"company",
	"company_name",
	"business_name",
	"address",
	"free_text",
	"message",
	"notes",
]);

export function stripSensitiveProperties(
	properties?: Record<string, unknown>,
): Record<string, unknown> {
	if (!properties) return {};
	const clean: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(properties)) {
		if (SENSITIVE_KEYS.has(key.toLowerCase())) continue;
		clean[key] = value;
	}
	return clean;
}

/** Routes where session recording and ad pixels must never run. */
const RECORDING_BLOCKED_PREFIXES = [
	"/portal",
	"/admin",
	"/login",
	"/pay",
	"/payment",
];

export function isRecordingBlockedPath(pathname: string): boolean {
	return RECORDING_BLOCKED_PREFIXES.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
	);
}

/**
 * The browser talks to PostHog through the site's own /ingest proxy
 * (see rewrites in next.config.js), NOT directly to posthog.com:
 * Safari's tracking prevention and most content blockers treat the
 * PostHog host as a known tracker and silently drop it, which cost us
 * every iPhone visit on launch day (2026-12-12). First-party traffic
 * to /ingest is forwarded server-side to PostHog Cloud US.
 * NEXT_PUBLIC_POSTHOG_HOST remains as an explicit override.
 */
export const POSTHOG_PROXY_PATH = "/ingest";
export const POSTHOG_UI_HOST = "https://us.posthog.com";
export const POSTHOG_READY_EVENT = "forhemit:posthog-ready";

export function getPostHogConfig(): { key: string; host: string } | null {
	const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
	if (!key) return null;
	return {
		key,
		host: process.env.NEXT_PUBLIC_POSTHOG_HOST || POSTHOG_PROXY_PATH,
	};
}

/**
 * The visitor's analytics identity for server-side reporting
 * (2026-12-13): the consent choice plus the anonymous PostHog
 * distinct ID, so the server can report the money events
 * (application_submitted, payment_completed) under the same
 * anonymous identity the visitor browsed with. Returns a null
 * distinct ID unless consent was granted AND PostHog actually
 * loaded; callers must treat anything but granted + ID as
 * "do not report".
 */
export function getAnalyticsIdentity(): {
	consent: "granted" | "denied" | null;
	distinctId: string | null;
} {
	const consent = getConsentChoice();
	if (consent !== "granted") return { consent, distinctId: null };
	try {
		const loaded = (posthog as unknown as { __loaded?: boolean }).__loaded;
		if (!loaded) return { consent, distinctId: null };
		return { consent, distinctId: posthog.get_distinct_id() ?? null };
	} catch {
		return { consent, distinctId: null };
	}
}
