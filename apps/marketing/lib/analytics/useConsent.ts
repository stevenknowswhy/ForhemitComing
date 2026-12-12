"use client";

import { useSyncExternalStore } from "react";
import {
	CONSENT_CHANGED_EVENT,
	getConsentChoice,
	type ConsentChoice,
} from "./consent";

/**
 * The visitor's current analytics consent choice, kept live across
 * components: the banner writes it, the analytics providers read it,
 * and the footer can reopen the banner at any time. Returns null
 * until the visitor has chosen (and during SSR).
 */
export function useConsentChoice(): ConsentChoice | null {
	return useSyncExternalStore(
		(onStoreChange) => {
			window.addEventListener(CONSENT_CHANGED_EVENT, onStoreChange);
			window.addEventListener("storage", onStoreChange);
			return () => {
				window.removeEventListener(CONSENT_CHANGED_EVENT, onStoreChange);
				window.removeEventListener("storage", onStoreChange);
			};
		},
		() => getConsentChoice(),
		() => null,
	);
}
