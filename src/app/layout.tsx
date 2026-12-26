import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import { SITE_NAME, SITE_URL, absoluteUrl } from '@/constant/site';
import { contactEmail } from '@/constant/contactInfo';
import { skills } from '@/constant/skillsData';
import { socialLinks } from '@/constant/socialLinks';
import { UIProvider } from '@/context/ui-context';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Terminal from '@/components/interactive/Terminal';

const plexSans = IBM_Plex_Sans({
  variable: '--font-ibm-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const description =
  'Full stack engineer in Dhaka, Bangladesh. I build products, the backends behind them, and the servers they run on.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Full Stack Engineer`,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [
      { url: '/icon', type: 'image/png' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [{ url: '/logo.png', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  verification: {
    google: 'gDV_gmN6sN_n00leYaqzuPnSrB8EL8lgxvHJJUb8GFM',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0f0e',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

const person = {
  '@type': 'Person',
  name: SITE_NAME,
  url: SITE_URL,
  image: absoluteUrl('/logo.png'),
  jobTitle: 'Full Stack Engineer',
  description,
  email: `mailto:${contactEmail}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'Bangladesh',
  },
  worksFor: { '@type': 'Organization', name: 'Digital Pylot' },
  knowsAbout: skills.flatMap((s) => s.description),
  sameAs: socialLinks.map((s) => s.href),
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'ProfilePage', url: SITE_URL, mainEntity: person },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'en-US',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <UIProvider>
          <a
            href="#main"
            className="fixed top-3 left-3 z-[70] -translate-y-20 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:translate-y-0"
          >
            Skip to content
          </a>
          <SmoothScroll />
          <Navbar />
          <main id="main" tabIndex={-1} className="min-h-[70dvh] outline-none">
            {children}
          </main>
          <Footer />
          <Terminal />
        </UIProvider>
      </body>
    </html>
  );
}
