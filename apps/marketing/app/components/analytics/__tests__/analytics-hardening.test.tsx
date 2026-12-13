import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ANALYTICS_EVENT_NAME } from "@forhemit/shared/lib/analytics";
import { setConsentChoice } from "@/lib/analytics/consent";

let currentPathname = "/";

vi.mock("next/navigation", () => ({
	usePathname: () => currentPathname,
}));

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
		...rest
	}: {
		href: string;
		children: React.ReactNode;
	}) => (
		<a href={href} {...rest}>
			{children}
		</a>
	),
}));

describe("Analytics & Consent Hardening", () => {
	beforeEach(() => {
		vi.resetModules();
		localStorage.clear();
		currentPathname = "/";
		vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "G-TEST12345");
		vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "1234567890");
	});

	afterEach(() => {
		cleanup();
		vi.unstubAllEnvs();
		delete window.gtag;
		delete window.fbq;
	});

	it("keeps custom analytics events wired after navigation and re-grants consent after Reject -> Accept", async () => {
		const { ThirdPartyAnalytics } = await import("../ThirdPartyAnalytics");
		const gtagSpy = vi.fn();
		const fbqSpy = vi.fn();
		window.gtag = gtagSpy;
		window.fbq = fbqSpy;
		setConsentChoice("granted");

		const { rerender } = render(<ThirdPartyAnalytics />);

		currentPathname = "/pricing";
		rerender(<ThirdPartyAnalytics />);

		window.dispatchEvent(
			new CustomEvent(ANALYTICS_EVENT_NAME, {
				detail: {
					event: "calculator_completed",
					properties: { email: "owner@example.com", track: "managed" },
				},
			}),
		);

		expect(gtagSpy).toHaveBeenCalledWith("event", "calculator_completed", {
			track: "managed",
		});
		expect(fbqSpy).toHaveBeenCalledWith(
			"trackCustom",
			"calculator_completed",
			{ track: "managed" },
		);

		gtagSpy.mockClear();
		fbqSpy.mockClear();

		// Switching to a blocked path suppresses pageviews and custom events
		currentPathname = "/pay/pay_123";
		rerender(<ThirdPartyAnalytics />);

		window.dispatchEvent(
			new CustomEvent(ANALYTICS_EVENT_NAME, {
				detail: { event: "should_not_fire", properties: {} },
			}),
		);
		expect(gtagSpy).not.toHaveBeenCalledWith(
			"event",
			"should_not_fire",
			expect.anything(),
		);
		expect(fbqSpy).not.toHaveBeenCalledWith(
			"trackCustom",
			"should_not_fire",
			expect.anything(),
		);

		// Reject then re-Accept re-grants consent on both tools
		currentPathname = "/";
		act(() => {
			setConsentChoice("denied");
		});
		rerender(<ThirdPartyAnalytics />);
		expect(gtagSpy).toHaveBeenCalledWith("consent", "update", {
			analytics_storage: "denied",
			ad_storage: "denied",
		});
		expect(fbqSpy).toHaveBeenCalledWith("consent", "revoke");

		gtagSpy.mockClear();
		fbqSpy.mockClear();
		act(() => {
			setConsentChoice("granted");
		});
		rerender(<ThirdPartyAnalytics />);
		expect(gtagSpy).toHaveBeenCalledWith("consent", "update", {
			analytics_storage: "granted",
			ad_storage: "granted",
		});
		expect(fbqSpy).toHaveBeenCalledWith("consent", "grant");
	});

	it("renders ConsentBanner on public routes with bg-actionbg, hides on blocked routes, and persists choices", async () => {
		const { ConsentBanner } = await import("../ConsentBanner");

		currentPathname = "/admin";
		const { rerender } = render(<ConsentBanner />);
		expect(
			screen.queryByRole("region", { name: "Analytics consent" }),
		).toBeNull();

		currentPathname = "/";
		rerender(<ConsentBanner />);
		const banner = screen.getByRole("region", { name: "Analytics consent" });
		expect(banner).toBeTruthy();

		const acceptBtn = screen.getByRole("button", { name: "Accept" });
		expect(acceptBtn.className).toContain("bg-actionbg");

		fireEvent.click(acceptBtn);
		expect(
			screen.queryByRole("region", { name: "Analytics consent" }),
		).toBeNull();
	});
});
