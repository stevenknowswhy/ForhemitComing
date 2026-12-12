import { describe, it, expect } from "vitest";
import {
	isRecordingBlockedPath,
	stripSensitiveProperties,
} from "../analytics/posthog";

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
	it("blocks portal, admin, login, and payment routes", () => {
		for (const path of [
			"/portal",
			"/portal/case/123",
			"/admin/daily-view",
			"/login",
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
