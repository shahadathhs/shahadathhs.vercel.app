import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/constant/site';
import { siteData } from '@/lib/structured-data';
import JsonLd from '@/components/layout/JsonLd';
import { UIProvider } from '@/context/ui-context';
import { Toaster } from '@/components/ui/sonner';
import Companions from '@/components/interactive/Companions';
import PetPanel from '@/components/interactive/PetPanel';
import Scenery from '@/components/interactive/Scenery';
import Navbar from '@/components/layout/Navbar';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Terminal from '@/components/interactive/Terminal';

const plexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Full Stack Engineer`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'gDV_gmN6sN_n00leYaqzuPnSrB8EL8lgxvHJJUb8GFM',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${plexMono.variable}`}>
      <body className="font-mono antialiased">
        <JsonLd data={siteData} />
        <UIProvider>
          <a
            href="#main"
            className="fixed top-3 left-3 z-[70] -translate-y-20 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:translate-y-0"
          >
            Skip to content
          </a>
          <Toaster />
          <Scenery />
          <SmoothScroll />
          <Navbar />
          <main id="main" tabIndex={-1} className="min-h-dvh outline-none">
            {children}
          </main>
          <Terminal />
          <Companions />
          <PetPanel />
        </UIProvider>
      </body>
    </html>
  );
}
