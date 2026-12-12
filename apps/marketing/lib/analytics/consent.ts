/**
 * Analytics consent (Stefano, 2026-12-12): every analytics and
 * advertising tool on the public site (PostHog, Google Analytics,
 * Meta Pixel) stays OFF until the visitor chooses. The landing banner
 * offers Accept / Reject; the choice is stored in localStorage, and
 * the footer "Cookie Settings" button reopens the banner so a visitor
 * can opt out (or back in) at any time.
 *
 * Vercel Analytics is cookieless and aggregate-only, so it is not
 * gated here; it is disclosed in the privacy policy alongside the rest.
 */

export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "forhemit:analytics-consent";
export const CONSENT_CHANGED_EVENT = "forhemit:consent-changed";
export const CONSENT_OPEN_EVENT = "forhemit:open-consent";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): StorageLike | null {
	if (typeof window === "undefined") return null;
	try {
		return window.localStorage;
	} catch {
		return null;
	}
}

/** The stored choice, or null when the visitor has not chosen yet. */
export function getConsentChoice(
	storage: StorageLike | null = defaultStorage(),
): ConsentChoice | null {
	if (!storage) return null;
	try {
		const raw = storage.getItem(CONSENT_STORAGE_KEY);
		return raw === "granted" || raw === "denied" ? raw : null;
	} catch {
		return null;
	}
}

/** Persist a choice and notify every listener in this tab. */
export function setConsentChoice(
	choice: ConsentChoice,
	storage: StorageLike | null = defaultStorage(),
): void {
	if (storage) {
		try {
			storage.setItem(CONSENT_STORAGE_KEY, choice);
		} catch {
			// Private mode etc.: the in-memory event below still applies
			// the choice for this page view.
		}
	}
	if (typeof window !== "undefined") {
		window.dispatchEvent(
			new CustomEvent<ConsentChoice>(CONSENT_CHANGED_EVENT, {
				detail: choice,
			}),
		);
	}
}

/** Ask the banner to show itself again (footer Cookie Settings). */
export function openConsentBanner(): void {
	if (typeof window !== "undefined") {
		window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
	}
}
