const path = require('path');

// Link headers for agent discovery (RFC 8288)
const linkHeaders = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</.well-known/openid-configuration>; rel="openid-configuration"',
  '</.well-known/oauth-authorization-server>; rel="oauth-authorization-server"',
  '</.well-known/oauth-protected-resource>; rel="oauth-protected-resource"',
  '</.well-known/mcp.json>; rel="mcp"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"',
  '</.well-known/agent-card.json>; rel="agent-card"',
  '</.well-known/agent-skills/index.json>; rel="agent-skills"',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    externalDir: true,
  },
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  turbopack: {
    root: path.resolve(__dirname, '../..'),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '618ukecvpc.ufs.sh',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'xdjt53kfvx.ufs.sh',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // Legacy forhemit.website domain redirect (permanent, HTTP 308):
    // send all legacy admin domain traffic directly to www.forhemit.com/admin.
    return [
      {
        source: '/admin/:path*',
        has: [{ type: 'host', value: 'forhemit.website' }],
        destination: 'https://www.forhemit.com/admin/:path*',
        permanent: true,
      },
      {
        source: '/admin/:path*',
        has: [{ type: 'host', value: 'www.forhemit.website' }],
        destination: 'https://www.forhemit.com/admin/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'forhemit.website' }],
        destination: 'https://www.forhemit.com/admin',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.forhemit.website' }],
        destination: 'https://www.forhemit.com/admin',
        permanent: true,
      },
      // Retired routes (PR-6, ruled 2026-11-17/18): permanent, single-hop.
      { source: '/signal-os', destination: '/contact', permanent: true },
      { source: '/lenders', destination: '/contact', permanent: true },
      { source: '/appraisers', destination: '/contact', permanent: true },
      { source: '/broker-screening', destination: '/brokers', permanent: true },
      { source: '/financial-accounting', destination: '/accounting-firms', permanent: true },
      { source: '/introduction', destination: '/education/start-here', permanent: true },
      { source: '/for-partners', destination: '/legal-practices', permanent: true },
      // Education section (ruled 2026-12-01, D1 A): /learn is the
      // permanent alias for the /education hub.
      { source: '/learn', destination: '/education', permanent: true },
      // Free-tools sequence Step 2 (2026-11-28): the resources hub lives at
      // /free-tools; /resources is its permanent alias.
      { source: '/resources', destination: '/free-tools', permanent: true },
      // Blog essay aliases (ruled 2026-11-28): the three essays are
      // standalone top-level routes, not Convex posts, so their /blog/*
      // URLs redirect permanently to the canonical essay routes instead
      // of hitting the Convex-backed /blog/[slug] route (which 500'd).
      { source: '/blog/the-exit-crisis', destination: '/the-exit-crisis', permanent: true },
      { source: '/blog/beyond-the-balance-sheet', destination: '/beyond-the-balance-sheet', permanent: true },
      { source: '/blog/how-employees-pay-for-the-company', destination: '/how-employees-pay-for-the-company', permanent: true },
    ];
  },
  // PostHog reverse proxy (Stefano, 2026-12-12): the browser sends
  // analytics to this site's own /ingest path and Vercel forwards it
  // to PostHog Cloud US. Direct calls to the PostHog host are dropped
  // by Safari tracking prevention and most content blockers, which
  // cost us every iPhone visit on launch day. Static assets (the
  // recorder and survey modules) come from the assets host.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Link',
            value: linkHeaders.join(', '),
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com https://uploadthing.com https://cdn.jsdelivr.net https://static.cloudflareinsights.com https://vercel.live https://*.vercel.live https://us-assets.i.posthog.com https://www.googletagmanager.com https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
              "font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net https://frontend-cdn.perplexity.ai",
              "img-src 'self' data: https: blob:",
              "media-src 'self' https://videos.pexels.com",
              "connect-src 'self' https://api.convex.dev https://uploadthing.com wss://uploadthing.com https://earnest-dinosaur-711.convex.cloud wss://earnest-dinosaur-711.convex.cloud https://*.supabase.co wss://*.supabase.co https://vercel.live https://*.vercel.live https://us.i.posthog.com https://us-assets.i.posthog.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
              "worker-src 'self' blob:",
              "frame-src 'self' https://js.stripe.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join('; '),
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
