import { describe, it, expect, vi, beforeEach } from "vitest";
import {
	getPostHogConfig,
	isRecordingBlockedPath,
	POSTHOG_PROXY_PATH,
	stripSensitiveProperties,
} from "../analytics/posthog";

describe("getPostHogConfig", () => {
	it("defaults to the first-party /ingest proxy host", () => {
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test");
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_HOST", "");
		expect(getPostHogConfig()).toEqual({
			key: "phc_test",
			host: POSTHOG_PROXY_PATH,
		});
		vi.unstubAllEnvs();
	});

	it("honors an explicit host override", () => {
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test");
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_HOST", "https://eu.i.posthog.com");
		expect(getPostHogConfig()?.host).toBe("https://eu.i.posthog.com");
		vi.unstubAllEnvs();
	});

	it("returns null without a key", () => {
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
		expect(getPostHogConfig()).toBeNull();
		vi.unstubAllEnvs();
	});
});

describe("stripSensitiveProperties", () => {
	it("removes personal data keys, case-insensitively", () => {
		expect(
			stripSensitiveProperties({
				email: "owner@example.com",
				Email: "owner@example.com",
				company_name: "Acme Fabrication",
				message: "free text",
				result: "pass",
				role: "founder",
			}),
		).toEqual({ result: "pass", role: "founder" });
	});

	it("passes anonymous properties through untouched", () => {
		expect(
			stripSensitiveProperties({ result: "not_yet", threshold: 50 }),
		).toEqual({ result: "not_yet", threshold: 50 });
	});

	it("handles missing properties", () => {
		expect(stripSensitiveProperties()).toEqual({});
	});
});

describe("isRecordingBlockedPath", () => {
	it("blocks portal, admin, login, pay, and payment routes", () => {
		for (const path of [
			"/portal",
			"/portal/case/123",
			"/admin/daily-view",
			"/login",
			"/pay",
			"/pay/pay_123",
			"/payment/success",
		]) {
			expect(isRecordingBlockedPath(path)).toBe(true);
		}
	});

	it("allows public marketing routes", () => {
		for (const path of ["/", "/pricing", "/education", "/business-owners"]) {
			expect(isRecordingBlockedPath(path)).toBe(false);
		}
	});

	it("does not block routes that merely start with a similar word", () => {
		expect(isRecordingBlockedPath("/logistics")).toBe(false);
	});
});

describe("getAnalyticsIdentity (server-side reporting)", () => {
	beforeEach(() => {
		localStorage.clear();
		vi.resetModules();
	});

	it("returns no distinct ID when consent was never granted", async () => {
		const { getAnalyticsIdentity } = await import("../analytics/posthog");
		const identity = getAnalyticsIdentity();
		expect(identity.consent).toBeNull();
		expect(identity.distinctId).toBeNull();
	});

	it("returns no distinct ID when consent was denied", async () => {
		const { setConsentChoice } = await import("../analytics/consent");
		setConsentChoice("denied");
		const { getAnalyticsIdentity } = await import("../analytics/posthog");
		const identity = getAnalyticsIdentity();
		expect(identity.consent).toBe("denied");
		expect(identity.distinctId).toBeNull();
	});

	it("returns no distinct ID when granted but PostHog never loaded", async () => {
		const { setConsentChoice } = await import("../analytics/consent");
		setConsentChoice("granted");
		const { getAnalyticsIdentity } = await import("../analytics/posthog");
		// posthog-js is imported but init() never ran in the test env,
		// so __loaded is falsy and no ID may be handed out.
		expect(getAnalyticsIdentity().distinctId).toBeNull();
	});
});
