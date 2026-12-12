import { describe, expect, it } from "vitest";
import {
	CONSENT_STORAGE_KEY,
	getConsentChoice,
	setConsentChoice,
} from "../analytics/consent";

function fakeStorage(initial: Record<string, string> = {}) {
	const map = new Map(Object.entries(initial));
	return {
		getItem: (k: string) => map.get(k) ?? null,
		setItem: (k: string, v: string) => void map.set(k, v),
		removeItem: (k: string) => void map.delete(k),
	};
}

describe("analytics consent storage", () => {
	it("returns null when nothing was chosen", () => {
		expect(getConsentChoice(fakeStorage())).toBeNull();
	});

	it("round-trips granted and denied", () => {
		const storage = fakeStorage();
		setConsentChoice("granted", storage);
		expect(getConsentChoice(storage)).toBe("granted");
		setConsentChoice("denied", storage);
		expect(getConsentChoice(storage)).toBe("denied");
	});

	it("ignores unrecognized stored values", () => {
		const storage = fakeStorage({ [CONSENT_STORAGE_KEY]: "yes-please" });
		expect(getConsentChoice(storage)).toBeNull();
	});

	it("returns null with no storage available (SSR)", () => {
		expect(getConsentChoice(null)).toBeNull();
	});
});
