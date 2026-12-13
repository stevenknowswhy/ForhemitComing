import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ANALYTICS_EVENT_NAME } from "@forhemit/shared/lib/analytics";
import { setConsentChoice } from "@/lib/analytics/consent";

let currentPathname = "/";

const replayInstanceMock = {
	startBuffering: vi.fn(),
	stop: vi.fn().mockResolvedValue(undefined),
};

const sentryMock = {
	init: vi.fn(),
	browserTracingIntegration: vi.fn(() => ({ name: "BrowserTracing" })),
	replayIntegration: vi.fn(() => replayInstanceMock),
	addIntegration: vi.fn(),
};

vi.mock("@sentry/nextjs", () => sentryMock);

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
		document.head.querySelectorAll("script").forEach((s) => s.remove());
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

	it("does not load GA4 or Meta Pixel scripts when landing on a blocked route, then loads on a public route", async () => {
		const { ThirdPartyAnalytics } = await import("../ThirdPartyAnalytics");
		currentPathname = "/pay/pay_123";
		setConsentChoice("granted");

		const { rerender } = render(<ThirdPartyAnalytics />);

		let scripts = Array.from(document.head.querySelectorAll("script")).map(
			(s) => s.getAttribute("src") ?? "",
		);
		expect(scripts.some((src) => src.includes("googletagmanager.com"))).toBe(
			false,
		);
		expect(scripts.some((src) => src.includes("connect.facebook.net"))).toBe(
			false,
		);
		expect(window.gtag).toBeUndefined();
		expect(window.fbq).toBeUndefined();

		currentPathname = "/";
		rerender(<ThirdPartyAnalytics />);

		scripts = Array.from(document.head.querySelectorAll("script")).map(
			(s) => s.getAttribute("src") ?? "",
		);
		expect(
			scripts.some((src) => src.includes("googletagmanager.com/gtag/js")),
		).toBe(true);
		expect(
			scripts.some((src) =>
				src.includes("connect.facebook.net/en_US/fbevents.js"),
			),
		).toBe(true);
		expect(window.gtag).toBeDefined();
		expect(window.fbq).toBeDefined();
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

	it("SentryProvider keeps error tracking active without attaching Replay pre-consent or on blocked routes, and stops Replay when entering blocked routes", async () => {
		sentryMock.init.mockClear();
		sentryMock.browserTracingIntegration.mockClear();
		sentryMock.replayIntegration.mockClear();
		sentryMock.addIntegration.mockClear();
		replayInstanceMock.startBuffering.mockClear();
		replayInstanceMock.stop.mockClear();

		vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://public@sentry.example.com/1");
		const { SentryProvider } = await import("../../providers/SentryProvider");

		currentPathname = "/pay/pay_123";
		setConsentChoice("granted");

		const { rerender } = render(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);

		expect(sentryMock.init).toHaveBeenCalledTimes(1);
		expect(sentryMock.init).toHaveBeenCalledWith(
			expect.objectContaining({
				dsn: "https://public@sentry.example.com/1",
				replaysSessionSampleRate: 0,
				replaysOnErrorSampleRate: 1.0,
			}),
		);
		expect(sentryMock.replayIntegration).not.toHaveBeenCalled();
		expect(sentryMock.addIntegration).not.toHaveBeenCalled();

		// Navigating to a public route with granted consent attaches Replay once
		currentPathname = "/";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(sentryMock.replayIntegration).toHaveBeenCalledTimes(1);
		expect(sentryMock.replayIntegration).toHaveBeenCalledWith({
			maskAllText: true,
			maskAllInputs: true,
			blockAllMedia: true,
		});
		expect(sentryMock.addIntegration).toHaveBeenCalledTimes(1);
		expect(sentryMock.addIntegration).toHaveBeenCalledWith(replayInstanceMock);

		// Entering /portal stops Replay (await microtasks for Promise-based stop())
		currentPathname = "/portal";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(replayInstanceMock.stop).toHaveBeenCalledTimes(1);
		await act(async () => {
			await Promise.resolve();
			await Promise.resolve();
		});

		// Returning to a public route resumes buffering
		currentPathname = "/pricing";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(replayInstanceMock.startBuffering).toHaveBeenCalledTimes(1);

		// Revoking consent stops Replay again
		act(() => {
			setConsentChoice("denied");
		});
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(replayInstanceMock.stop).toHaveBeenCalledTimes(2);
	});

	it("SentryProvider waits for async Replay stop() before calling startBuffering(), and rechecks latest route", async () => {
		sentryMock.init.mockClear();
		sentryMock.browserTracingIntegration.mockClear();
		sentryMock.replayIntegration.mockClear();
		sentryMock.addIntegration.mockClear();
		replayInstanceMock.startBuffering.mockClear();
		replayInstanceMock.stop.mockClear();

		vi.stubEnv("NEXT_PUBLIC_SENTRY_DSN", "https://public@sentry.example.com/1");
		const { SentryProvider } = await import("../../providers/SentryProvider");

		currentPathname = "/";
		setConsentChoice("granted");

		const { rerender } = render(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(sentryMock.addIntegration).toHaveBeenCalledTimes(1);

		let resolveStop1!: () => void;
		replayInstanceMock.stop.mockImplementationOnce(
			() =>
				new Promise<void>((r) => {
					resolveStop1 = r;
				}),
		);

		// Enter blocked route -> starts async shutdown
		currentPathname = "/portal";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(replayInstanceMock.stop).toHaveBeenCalledTimes(1);

		// Return to public route before shutdown resolves -> must NOT call startBuffering yet
		currentPathname = "/pricing";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		expect(replayInstanceMock.startBuffering).toHaveBeenCalledTimes(0);

		// Resolve first shutdown -> now startBuffering fires once
		await act(async () => {
			resolveStop1();
			await Promise.resolve();
			await Promise.resolve();
		});
		expect(replayInstanceMock.startBuffering).toHaveBeenCalledTimes(1);

		// Start a second async shutdown, bounce public -> blocked before resolve -> stays stopped
		let resolveStop2!: () => void;
		replayInstanceMock.stop.mockImplementationOnce(
			() =>
				new Promise<void>((r) => {
					resolveStop2 = r;
				}),
		);

		currentPathname = "/portal";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		currentPathname = "/pricing";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);
		currentPathname = "/admin";
		rerender(
			<SentryProvider>
				<div />
			</SentryProvider>,
		);

		await act(async () => {
			resolveStop2();
			await Promise.resolve();
			await Promise.resolve();
		});
		expect(replayInstanceMock.startBuffering).toHaveBeenCalledTimes(1);
	});
});
