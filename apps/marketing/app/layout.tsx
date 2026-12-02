import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { Cormorant_Garamond, DM_Mono, Inter } from 'next/font/google'
import './globals.css'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { MaintenanceBanner } from './components/layout/MaintenanceBanner'
import { ConvexClientProvider } from './components/providers/ConvexProvider'
import { HomeModalProvider } from './home/components/HomeModalProvider'
import { ThemeProvider } from './components/providers/ThemeProvider'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SentryProvider } from './components/providers/SentryProvider'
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
    <html lang="en" data-theme="light" className={`${cormorant.variable} ${dmMono.variable} ${inter.variable}`} suppressHydrationWarning data-scroll-behavior="smooth" style={{ colorScheme: "light" }}>
      <head>
        {/* Marks JS availability before first paint: reveal-hidden styles in
            app/home/styles/home-persuasion.css apply only under html.js, so
            no-JS, print, and crawler contexts never lose content. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  localStorage.setItem('forhemit-theme', 'light');
                  document.documentElement.setAttribute('data-theme', 'light');
                  document.documentElement.style.colorScheme = 'light';
                  
                  // Handle blog theme (if on blog page)
                  if (window.location.pathname.startsWith('/blog')) {
                    localStorage.setItem('forhemit-blog-theme', 'light');
                    document.documentElement.classList.add('blog-light');
                    document.documentElement.classList.remove('blog-dark');
                  }
                } catch (e) {}
              })();
            `,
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
          <ErrorBoundary>
            <SentryProvider>
              <ConvexClientProvider convexUrl={env.NEXT_PUBLIC_CONVEX_URL}>
                {/* Phase 0c (D2 A): the Check/intake modal provider lives in
                    the root layout so every Check button on every route
                    opens the one modal (D3 A). It previously wrapped only
                    the homepage in app/page.tsx. */}
                <HomeModalProvider>
                  <MaintenanceBanner />
                  {/* Ink Phase 1: the pill nav + unified SiteFooter replace
                      the GlobalHeader / Navigation / GlobalFooter chrome. */}
                  <SiteHeader />
                  {children}
                  <SiteFooter />
                  <WebMCP />
                </HomeModalProvider>
              </ConvexClientProvider>
            </SentryProvider>
          </ErrorBoundary>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
