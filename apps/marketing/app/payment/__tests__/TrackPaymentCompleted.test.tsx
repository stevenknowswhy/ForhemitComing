import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import { setConsentChoice } from "@/lib/analytics/consent";
import { POSTHOG_READY_EVENT } from "@/lib/analytics/posthog";

const { attachIdentityMock, trackMock, posthogState, posthogMock } =
	vi.hoisted(() => {
		const state = {
			loaded: false,
			optedOut: false,
		};
		return {
			attachIdentityMock: vi.fn().mockResolvedValue({ ok: true }),
			trackMock: vi.fn(),
			posthogState: state,
			posthogMock: {
				get __loaded() {
					return state.loaded;
				},
				init: vi.fn((_key: string, options?: { loaded?: () => void }) => {
					state.loaded = true;
					options?.loaded?.();
				}),
				get_distinct_id: vi.fn(() => "anon-distinct-123"),
				opt_out_capturing: vi.fn(() => {
					state.optedOut = true;
				}),
				opt_in_capturing: vi.fn(() => {
					state.optedOut = false;
				}),
				has_opted_out_capturing: vi.fn(() => state.optedOut),
				reset: vi.fn(),
				capture: vi.fn(),
				stopSessionRecording: vi.fn(),
				startSessionRecording: vi.fn(),
			},
		};
	});

vi.mock("next/navigation", () => ({
	usePathname: () => "/payment/success",
}));

vi.mock("convex/react", () => ({
	useMutation: () => attachIdentityMock,
}));

vi.mock("@vercel/analytics", () => ({
	track: (...args: unknown[]) => trackMock(...args),
}));

vi.mock("posthog-js", () => ({
	default: posthogMock,
}));

describe("TrackPaymentCompleted", () => {
	beforeEach(() => {
		vi.resetModules();
		localStorage.clear();
		posthogState.loaded = false;
		posthogState.optedOut = false;
		attachIdentityMock.mockClear();
		trackMock.mockClear();
		posthogMock.init.mockClear();
		posthogMock.get_distinct_id.mockClear();
		posthogMock.stopSessionRecording.mockClear();
		vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "phc_test_key");
		window.history.replaceState(
			{},
			"",
			"/payment/success?payment=pay_test_123",
		);
	});

	afterEach(() => {
		cleanup();
		vi.unstubAllEnvs();
	});

	it("attaches PostHog identity on a cold load of /payment/success when PostHogProvider initializes after child mount", async () => {
		setConsentChoice("granted");

		const { PostHogProvider } = await import(
			"../../components/providers/PostHogProvider"
		);
		const { TrackPaymentCompleted } = await import("../TrackPaymentCompleted");

		render(
			<PostHogProvider>
				<TrackPaymentCompleted />
			</PostHogProvider>,
		);

		expect(attachIdentityMock).toHaveBeenCalledTimes(1);
		expect(attachIdentityMock).toHaveBeenCalledWith({
			paymentId: "pay_test_123",
			consent: "granted",
			distinctId: "anon-distinct-123",
		});
		expect(trackMock).toHaveBeenCalledTimes(1);
		expect(trackMock).toHaveBeenCalledWith("payment_completed");
		expect(posthogMock.init).toHaveBeenCalledWith(
			"phc_test_key",
			expect.objectContaining({
				disable_session_recording: true,
			}),
		);
	});

	it("does not attach identity when consent is denied or unset", async () => {
		const { PostHogProvider } = await import(
			"../../components/providers/PostHogProvider"
		);
		const { TrackPaymentCompleted } = await import("../TrackPaymentCompleted");

		// Unset consent
		render(
			<PostHogProvider>
				<TrackPaymentCompleted />
			</PostHogProvider>,
		);
		expect(attachIdentityMock).not.toHaveBeenCalled();
		expect(posthogMock.init).not.toHaveBeenCalled();

		cleanup();
		vi.resetModules();
		setConsentChoice("denied");
		const { PostHogProvider: PostHogProvider2 } = await import(
			"../../components/providers/PostHogProvider"
		);
		const { TrackPaymentCompleted: TrackPaymentCompleted2 } = await import(
			"../TrackPaymentCompleted"
		);

		render(
			<PostHogProvider2>
				<TrackPaymentCompleted2 />
			</PostHogProvider2>,
		);
		expect(attachIdentityMock).not.toHaveBeenCalled();
		expect(posthogMock.init).not.toHaveBeenCalled();
	});

	it("retries attaching identity on a subsequent ready event if the first mutation transiently fails, and stops after success", async () => {
		setConsentChoice("granted");
		attachIdentityMock.mockRejectedValueOnce(new Error("transient network error"));

		const { PostHogProvider } = await import(
			"../../components/providers/PostHogProvider"
		);
		const { TrackPaymentCompleted } = await import("../TrackPaymentCompleted");

		render(
			<PostHogProvider>
				<TrackPaymentCompleted />
			</PostHogProvider>,
		);

		await act(async () => {
			await Promise.resolve();
			await Promise.resolve();
		});
		expect(attachIdentityMock).toHaveBeenCalledTimes(1);

		await act(async () => {
			window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
			await Promise.resolve();
			await Promise.resolve();
		});
		expect(attachIdentityMock).toHaveBeenCalledTimes(2);

		await act(async () => {
			window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
			await Promise.resolve();
			await Promise.resolve();
		});
		expect(attachIdentityMock).toHaveBeenCalledTimes(2);
	});
});
