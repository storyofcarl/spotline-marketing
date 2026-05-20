/**
 * Root layout — fonts (Sora display, Inter body), shared chrome, analytics.
 */

import type { Metadata, Viewport } from 'next';
import { Sora, Inter } from 'next/font/google';
import { Analytics as VercelAnalytics } from '@vercel/analytics/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import { SITE } from '@/lib/site';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'TV commercials for car dealers',
    'car dealership advertising',
    'dealership video ads',
    'used car dealer advertising',
    'franchised dealer marketing',
    'monthly commercial production',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ['/og-image.svg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

export const viewport: Viewport = {
  themeColor: '#080F1A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Organization JSON-LD for richer search results.
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    parentOrganization: { '@type': 'Organization', name: 'Composition Media' },
  };

  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <head>
        {/* Map Next font CSS variables onto the brand tokens. */}
        <style>{`
          :root {
            --font-display: var(--font-sora), system-ui, sans-serif;
            --font-body: var(--font-inter), system-ui, sans-serif;
          }
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <VercelAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
