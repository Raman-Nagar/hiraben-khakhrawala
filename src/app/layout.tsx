import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { BUSINESS_CONFIG } from '@/config/business';
import { EnquiryProvider } from '@/components/EnquiryContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { LocalBusinessJsonLd } from '@/components/StructuredData';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.seo.siteUrl),
  title: {
    default: BUSINESS_CONFIG.seo.defaultTitle,
    template: `%s | ${BUSINESS_CONFIG.brand.name}`,
  },
  description: BUSINESS_CONFIG.seo.description,
  keywords: [
    'Hiraben Khakhrawala',
    'Khakhra Vidyavihar East',
    'Khakhra Ghatkopar East',
    'Gujarati Snacks Mumbai',
    'Methi Masala Khakhra',
    'Jeera Masala Khakhra',
    'Bhakhri Mumbai',
    'Diwali Special Pure Farsan',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BUSINESS_CONFIG.seo.siteUrl,
    siteName: BUSINESS_CONFIG.brand.name,
    title: BUSINESS_CONFIG.seo.defaultTitle,
    description: BUSINESS_CONFIG.seo.description,
    images: [
      {
        url: '/images/hero-spread.jpg',
        width: 1600,
        height: 900,
        alt: 'Editorial Gujarati khakhra, bhakhri, and masala chai spread',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: BUSINESS_CONFIG.seo.defaultTitle,
    description: BUSINESS_CONFIG.seo.description,
    images: ['/images/hero-spread.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-charcoal">
        <LocalBusinessJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-maroon focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
        >
          Skip to main content
        </a>
        <EnquiryProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileStickyBar />
        </EnquiryProvider>
      </body>
    </html>
  );
}
