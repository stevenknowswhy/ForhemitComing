import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "portal-magic-link.spec.ts",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  reporter: process.env.CI
    ? [["list"], ["html", { open: "never" }]]
    : "list",
  use: {
    baseURL: "http://localhost:3001",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: [
    {
      command: "node e2e/helpers/portal-e2e-stub.mjs",
      url: "http://127.0.0.1:4555/__health",
      reuseExistingServer: false,
      timeout: 30_000,
      env: {
        PORT: "4555",
      },
    },
    {
      command: "npx next dev -p 3001",
      url: "http://localhost:3001/api/health",
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        NEXT_PUBLIC_CONVEX_URL: "https://placeholder.convex.cloud",
        NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_test_placeholder",
        NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:4555",
        SUPABASE_URL: "http://127.0.0.1:4555",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "e2e-anon-key",
        SUPABASE_SERVICE_ROLE_KEY: "e2e-service-role-key",
        RESEND_API_KEY: "re_e2e_test_key",
        RESEND_API_URL: "http://127.0.0.1:4555/resend/emails",
        NEXT_PUBLIC_SITE_URL: "http://localhost:3001",
        ADMIN_TOKEN: "e2e-admin-secret-token",
      },
    },
  ],
});
