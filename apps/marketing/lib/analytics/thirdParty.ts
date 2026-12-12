/**
 * Google Analytics 4 and Meta Pixel configuration.
 *
 * Both tools load ONLY after the visitor grants analytics consent
 * (see lib/analytics/consent.ts), and both no-op entirely when their
 * env var is unset, so preview and local builds never send data.
 * IDs are public identifiers (they ship in the page by design), not
 * secrets.
 */
export interface ThirdPartyConfig {
	gaMeasurementId: string | null;
	metaPixelId: string | null;
}

export function getThirdPartyConfig(): ThirdPartyConfig {
	return {
		gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null,
		metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || null,
	};
}
