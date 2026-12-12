import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { Cormorant_Garamond, DM_Mono, Inter, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { MaintenanceBanner } from './components/layout/MaintenanceBanner'
import { ConvexClientProvider } from './components/providers/ConvexProvider'
import { HomeModalProvider } from './home/components/HomeModalProvider'
import { ThemeProvider, themeInitScript } from '@forhemit/shared/design-system'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SentryProvider } from './components/providers/SentryProvider'
import { PostHogProvider } from './components/providers/PostHogProvider'
import { ConsentBanner } from './components/analytics/ConsentBanner'
import { ThirdPartyAnalytics } from './components/analytics/ThirdPartyAnalytics'
import { env } from '@/lib/env'
import { WebMCP } from '@/components/agent-readiness/WebMCP'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

/* The rebuild's display/body face (D30): Source Sans 3, self-hosted by
   next/font (D42). The design-system --font-body token reads this
   variable; legacy pages keep Inter/Cormorant until their group. */
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-source-sans',
  display: 'swap',
})

const baseUrl = env.NEXT_PUBLIC_SITE_URL ?? 'https://www.forhemit.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Forhemit | 100% Employee Ownership Succession for Founder-Led Businesses',
    template: '%s | Forhemit',
  },
  description:
    'Transition your business to 100% employee ownership. Preserve your legacy and steward your company\'s future with Forhemit — Section 1042 tax-deferred treatment may be available to qualifying sellers.',
  keywords: [
    'ESOP succession',
    'employee ownership transition',
    'Section 1042 tax deferral',
    'founder exit planning',
    'business succession',
    'employee ownership trust',
    'ESOP structuring',
  ],
  authors: [{ name: 'Forhemit PBC' }],
  creator: 'Forhemit PBC',
  publisher: 'Forhemit PBC',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'Forhemit PBC',
    title: 'Forhemit | 100% Employee Ownership Succession',
    description: 'Transition your business to 100% employee ownership. Preserve your legacy — Section 1042 tax-deferred treatment may be available to qualifying sellers.',
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Forhemit - Founder Exit and ESOP Succession',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forhemit | 100% Employee Ownership Succession',
    description: 'Transition your business to 100% employee ownership. Preserve your legacy — Section 1042 tax-deferred treatment may be available to qualifying sellers.',
    images: [`${baseUrl}/og-image.png`],
    creator: '@forhemit',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff', // Light theme browser chrome
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="light" className={`${cormorant.variable} ${dmMono.variable} ${inter.variable} ${sourceSans.variable}`} suppressHydrationWarning data-scroll-behavior="smooth" style={{ colorScheme: "light" }}>
      <head>
        {/* Marks JS availability before first paint: reveal-hidden styles in
            app/home/styles/home-persuasion.css apply only under html.js, so
            no-JS, print, and crawler contexts never lose content. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        {/* Theme init (D1–D4): applies the stored mode before first
            paint — light on a first-ever visit; a stored choice lives in
            localStorage and is respected on every return visit (D4).
            Shared verbatim with the admin app (D12)
            via @forhemit/shared/design-system. */}
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {/* PR A (A11Y-01, WCAG 2.4.1): skip link — the first focusable
            element on every route. Its target is the page's single
            <main id="main" tabIndex={-1}> (PR A landmark pass). */}
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <ThemeProvider>
          <SentryProvider>
            <PostHogProvider>
            <ErrorBoundary>
              <ConvexClientProvider convexUrl={env.NEXT_PUBLIC_CONVEX_URL}>
                {/* Phase 0c (D2 A): the Check/intake modal provider lives in
                    the root layout so every Check button on every route
                    opens the one modal (D3 A). It previously wrapped only
                    the homepage in app/page.tsx. */}
                <HomeModalProvider>
                  <MaintenanceBanner />
                  {/* The one chrome (D225, gate G4): SiteHeader/SiteFooter
                      render on every marketing route, the homepage
                      included; app routes (/admin, /portal, /login) and
                      the printable one-pager keep their own patterns. */}
                  <SiteHeader />
                  {children}
                  <SiteFooter />
                  <WebMCP />
                  <ThirdPartyAnalytics />
                  <ConsentBanner />
                </HomeModalProvider>
              </ConvexClientProvider>
            </ErrorBoundary>
            </PostHogProvider>
          </SentryProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
