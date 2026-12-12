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

/** Routes where session recording must never run. */
const RECORDING_BLOCKED_PREFIXES = ["/portal", "/admin", "/login", "/payment"];

export function isRecordingBlockedPath(pathname: string): boolean {
	return RECORDING_BLOCKED_PREFIXES.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
	);
}

export function getPostHogConfig(): { key: string; host: string } | null {
	const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
	if (!key) return null;
	return {
		key,
		host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
	};
}
