/**
 * Analytics event bus.
 *
 * Events are dispatched as a `forhemit:analytics` CustomEvent on window.
 * The marketing app's PostHogProvider listens for that event and forwards
 * it to PostHog (after stripping personal data). Keeping this package
 * provider-free means the admin app and shared hooks can emit events
 * without taking a dependency on any analytics vendor, and no event is
 * ever sent anywhere until a provider mounts and a project key exists.
 *
 * Rules for callers:
 * - Event names are stable, snake_case, and describe a completed action.
 * - NEVER pass personal data: no names, emails, phone numbers, company
 *   names, or free text. Anonymous outcomes, roles, and categories only.
 */

export const ANALYTICS_EVENT_NAME = "forhemit:analytics";

export interface AnalyticsEventDetail {
	event: string;
	properties?: Record<string, unknown>;
	/** True when the event came through trackCRM (kept for provider routing). */
	crm?: boolean;
}

function dispatch(detail: AnalyticsEventDetail): void {
	if (typeof window === "undefined") return;
	window.dispatchEvent(
		new CustomEvent<AnalyticsEventDetail>(ANALYTICS_EVENT_NAME, { detail }),
	);
}

export function trackEvent(
	event: string,
	properties?: Record<string, unknown>,
): void {
	dispatch({ event, properties });
}

export function trackCRM(
	action: string,
	data?: Record<string, unknown>,
): void {
	dispatch({ event: action, properties: data, crm: true });
}
