const DEFAULT_RESEND_API_URL = "https://api.resend.com/emails";
const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "::1"]);

/**
 * Resolve the Resend API endpoint. Production always uses the official Resend
 * HTTPS endpoint; non-production environments may override to a loopback stub
 * (`http://127.0.0.1:*` / `http://localhost:*`) for hermetic E2E tests.
 */
export function resolveResendApiUrl(): string {
  if (process.env.NODE_ENV === "production") {
    return DEFAULT_RESEND_API_URL;
  }
  const override = process.env.RESEND_API_URL?.trim();
  if (!override) return DEFAULT_RESEND_API_URL;
  try {
    const parsed = new URL(override);
    if (parsed.protocol === "http:" && LOOPBACK_HOSTS.has(parsed.hostname)) {
      return parsed.toString();
    }
  } catch {
    // Ignore malformed override and fall back to the official endpoint.
  }
  return DEFAULT_RESEND_API_URL;
}
