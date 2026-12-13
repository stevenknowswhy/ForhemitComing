import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

const convexUrlSchema = z.union([
  z.string().url(),
  z.literal("https://dummy.convex.cloud"),
]);

export const env = createEnv({
  server: {
    UPLOADTHING_TOKEN: z.string().optional(),
    UPLOADTHING_APP_ID: z.string().optional(),
    UNSPLASH_APPLICATION_ID: z.string().optional(),
    UNSPLASH_ACCESS_KEY: z.string().optional(),
    UNSPLASH_SECRET_KEY: z.string().optional(),
    CONVEX_DEPLOYMENT: z.string().optional(),
    /** Used by `npx convex deploy` / CI — never commit the value */
    CONVEX_DEPLOY_KEY: z.string().optional(),
  },
  client: {
    NEXT_PUBLIC_CONVEX_URL: convexUrlSchema,
    NEXT_PUBLIC_CONVEX_SITE_URL: z.string().url().optional(),
    NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
    NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
    // A full URL, or the first-party proxy path ("/ingest") that
    // routes PostHog through this site's own domain (2026-12-12).
    NEXT_PUBLIC_POSTHOG_HOST: z
      .string()
      .refine((value) => value.startsWith("/") || z.string().url().safeParse(value).success, {
        message: "Must be a URL or an absolute path like /ingest",
      })
      .optional(),
    NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional(),
    NEXT_PUBLIC_META_PIXEL_ID: z.string().optional(),
  },
  runtimeEnv: {
    UPLOADTHING_TOKEN: process.env.UPLOADTHING_TOKEN,
    UPLOADTHING_APP_ID: process.env.UPLOADTHING_APP_ID,
    UNSPLASH_APPLICATION_ID: process.env.UNSPLASH_APPLICATION_ID,
    UNSPLASH_ACCESS_KEY: process.env.UNSPLASH_ACCESS_KEY,
    UNSPLASH_SECRET_KEY: process.env.UNSPLASH_SECRET_KEY,
    CONVEX_DEPLOYMENT: process.env.CONVEX_DEPLOYMENT,
    CONVEX_DEPLOY_KEY: process.env.CONVEX_DEPLOY_KEY,
    NEXT_PUBLIC_CONVEX_URL:
      process.env.NEXT_PUBLIC_CONVEX_URL ?? "https://dummy.convex.cloud",
    NEXT_PUBLIC_CONVEX_SITE_URL: process.env.NEXT_PUBLIC_CONVEX_SITE_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  },
  emptyStringAsUndefined: true,
});
