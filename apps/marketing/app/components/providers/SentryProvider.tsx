"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

let sentryInitialized = false;

export function SentryProvider({ children }: { children: React.ReactNode }) {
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
        replaysSessionSampleRate: 0.1,
        integrations: [
          Sentry.replayIntegration(),
          Sentry.browserTracingIntegration(),
        ],
      });
    }
  }, []);

  return <>{children}</>;
}
