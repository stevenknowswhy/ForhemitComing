"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import * as Sentry from "@sentry/nextjs";
import { isRecordingBlockedPath } from "@/lib/analytics/posthog";
import { useConsentChoice } from "@/lib/analytics/useConsent";

let sentryInitialized = false;
let replayIntegrationInstance: ReturnType<
  typeof Sentry.replayIntegration
> | null = null;
let replayActive = false;
let replayStopping: Promise<void> | null = null;
let desiredReplayAllowed = false;

function syncReplay(allow: boolean) {
  desiredReplayAllowed = allow;

  if (allow) {
    if (replayStopping) return;
    if (!replayIntegrationInstance) {
      replayIntegrationInstance = Sentry.replayIntegration({
        maskAllText: true,
        maskAllInputs: true,
        blockAllMedia: true,
      });
      Sentry.addIntegration(replayIntegrationInstance);
      replayActive = true;
    } else if (!replayActive) {
      replayIntegrationInstance.startBuffering();
      replayActive = true;
    }
    return;
  }

  if (replayIntegrationInstance && replayActive && !replayStopping) {
    replayActive = false;
    const stopPromise = Promise.resolve(replayIntegrationInstance.stop())
      .catch(() => {
        // Ignore shutdown errors during navigation/teardown.
      })
      .finally(() => {
        if (replayStopping === stopPromise) {
          replayStopping = null;
        }
        if (desiredReplayAllowed && replayIntegrationInstance && !replayActive) {
          replayIntegrationInstance.startBuffering();
          replayActive = true;
        }
      });
    replayStopping = stopPromise;
  }
}

export function SentryProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const consent = useConsentChoice();

  useEffect(() => {
    // Only initialize once on client (StrictMode-safe)
    if (
      !sentryInitialized &&
      typeof window !== "undefined" &&
      process.env.NEXT_PUBLIC_SENTRY_DSN
    ) {
      sentryInitialized = true;
      Sentry.init({
        dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
        tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,
        debug: process.env.NODE_ENV === "development",
        replaysOnErrorSampleRate: 1.0,
        replaysSessionSampleRate: 0,
        integrations: [Sentry.browserTracingIntegration()],
      });
    }
  }, []);

  useEffect(() => {
    if (!sentryInitialized) return;
    const allowReplay =
      consent === "granted" &&
      Boolean(pathname) &&
      !isRecordingBlockedPath(pathname);
    syncReplay(allowReplay);
  }, [consent, pathname]);

  return <>{children}</>;
}
