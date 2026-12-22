import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Shell } from '@/components/Shell';
import { ToastProvider } from '@/components/Toast';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Cesar Salem · Full Stack AI Developer',
    template: '%s · Cesar Salem',
  },
  description: site.description,
  applicationName: 'Cesar Salem',
  authors: [{ name: 'Cesar Salem', url: site.url }],
  creator: 'Cesar Salem',
  keywords: [
    'Cesar Salem',
    'Full Stack AI Developer',
    'AI agents',
    'MCP',
    'Voice AI',
    'Next.js',
    'TypeScript',
    'Solana',
    'Algorand',
    'Philippines',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: 'Cesar Salem',
    title: 'Cesar Salem · Full Stack AI Developer',
    description: site.ogDescription,
    locale: 'en_US',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Cesar Salem, Full Stack AI Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cesar Salem · Full Stack AI Developer',
    description: site.ogDescription,
    creator: '@idderfsalem',
    images: ['/og.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#090909' },
    { media: '(prefers-color-scheme: dark)', color: '#090909' },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('cesar-theme')||'dark';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.dataset.theme=d?'dark':'light';r.dataset.themePreference=t;r.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Cesar Salem',
  alternateName: ['Idderf Salem', 'slubbles'],
  url: site.url,
  image: `${site.url}/cesar-photo.jpg`,
  jobTitle: 'Full Stack AI Developer',
  description: site.description,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PH',
  },
  sameAs: [site.github, site.x, site.linkedin, site.facebook],
  knowsAbout: [
    'AI agents',
    'Model Context Protocol',
    'Agent memory',
    'Voice interfaces',
    'AI video',
    'Next.js',
    'TypeScript',
    'Python',
    'Rust',
    'Stripe',
    'Solana',
    'Algorand',
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ToastProvider>
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <Shell>{children}</Shell>
        </ToastProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
