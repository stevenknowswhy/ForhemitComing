"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	CONSENT_OPEN_EVENT,
	setConsentChoice,
	type ConsentChoice,
} from "@/lib/analytics/consent";
import { isRecordingBlockedPath } from "@/lib/analytics/posthog";
import { useConsentChoice } from "@/lib/analytics/useConsent";

const EMPTY_SUBSCRIBE = () => () => {};

/**
 * The landing consent banner (Stefano, 2026-12-12).
 *
 * Shows after hydration on public pages until the visitor chooses, and
 * again whenever the footer "Cookie Settings" button reopens it.
 * Accept turns the analytics tools on (PostHog, Google Analytics,
 * Meta Pixel); Reject keeps them all off. Either choice is remembered on
 * this device and can be changed at any time from the footer.
 */
export function ConsentBanner() {
	const isClient = useSyncExternalStore(
		EMPTY_SUBSCRIBE,
		() => true,
		() => false,
	);
	const pathname = usePathname();
	const choice = useConsentChoice();
	const [reopened, setReopened] = useState(false);
	const [justChose, setJustChose] = useState<ConsentChoice | null>(null);

	useEffect(() => {
		const open = () => {
			setJustChose(null);
			setReopened(true);
		};
		window.addEventListener(CONSENT_OPEN_EVENT, open);
		return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
	}, []);

	if (!isClient) return null;

	const onBlockedRoute = isRecordingBlockedPath(pathname ?? "");
	const visible =
		reopened || (!onBlockedRoute && choice === null && justChose === null);
	if (!visible) return null;

	const choose = (next: ConsentChoice) => {
		setConsentChoice(next);
		setJustChose(next);
		setReopened(false);
	};

	return (
		<div
			role="region"
			aria-label="Analytics consent"
			className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper px-5 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
		>
			<div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-3">
				<p className="min-w-64 flex-1 font-body text-small text-bodytext">
					We use cookies and analytics tools (PostHog, Google
					Analytics, and the Meta Pixel) to understand how visitors
					use this site and to measure our outreach. Nothing is
					collected until you choose. Read our{" "}
					<Link href="/privacy" className="underline">
						Privacy Policy
					</Link>
					.
				</p>
				<div className="flex items-center gap-3">
					<button
						type="button"
						onClick={() => choose("denied")}
						className="cursor-pointer rounded-full border border-line px-5 py-2 font-body text-small text-bodytext focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
					>
						Reject
					</button>
					<button
						type="button"
						onClick={() => choose("granted")}
						className="cursor-pointer rounded-full border border-actionbg bg-actionbg px-5 py-2 font-body text-small font-semibold text-onaction focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
					>
						Accept
					</button>
				</div>
			</div>
		</div>
	);
}
