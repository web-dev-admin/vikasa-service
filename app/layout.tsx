import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SEO_BRAND, getSiteUrl, isPreviewDeployment } from '@/lib/seo/config';
import PWARegistration from '@/components/pwa/PWARegistration';
import { MetaPixelRouteTracker } from '@/components/analytics/MetaPixel';

// High-performance system typography stack with zero font-download latency
const inter = { className: 'font-sans' };

const baseUrl = getSiteUrl();
const isPreview = isPreviewDeployment();

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Interior Designers & Home Services in Erode | Vikasa',
    template: '%s | Vikasa Services',
  },
  description:
    'Turnkey interior design, modular kitchens, custom plywood wardrobes, and verified home service technicians for carpentry, electrical, plumbing, painting & AC service in Erode, Tamil Nadu.',
  authors: [{ name: SEO_BRAND.legalName, url: baseUrl }],
  creator: SEO_BRAND.shortName,
  publisher: SEO_BRAND.shortName,
  applicationName: SEO_BRAND.shortName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo/vikasa_interior_logo.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/icons/icon-192x192.png',
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Vikasa',
  },
  openGraph: {
    title: 'Interior Designers & Home Services in Erode | Vikasa',
    description:
      'Turnkey interior design, custom plywood woodwork, and verified technicians for carpentry, electrical, plumbing, painting & AC services in Erode and Tamil Nadu.',
    url: baseUrl,
    siteName: SEO_BRAND.shortName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: SEO_BRAND.ogImagePath,
        width: SEO_BRAND.ogImageWidth,
        height: SEO_BRAND.ogImageHeight,
        alt: SEO_BRAND.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Designers & Home Services in Erode | Vikasa',
    description:
      'Modular kitchens, custom wardrobes, false ceilings, and verified home technicians across Erode & Tamil Nadu. Call/WhatsApp: +91 98656 52420.',
    images: [SEO_BRAND.ogImagePath],
  },
  robots: isPreview
    ? {
        index: false,
        follow: false,
      }
    : {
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Meta Domain Verification Tag */}
        <meta name="facebook-domain-verification" content="1e7tx9xyqihrixp5zeyk9q7swk9t2y" />
        {/* Meta Pixel Base Code: Injected directly into <head> of every page */}
        <script
          id="meta-pixel-base"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '1273210955258944');fbq('track', 'PageView');`,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1273210955258944&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body className={`${inter.className} min-h-full flex flex-col`} suppressHydrationWarning>
        <MetaPixelRouteTracker />
        <PWARegistration />
        {children}
      </body>
    </html>
  );
}
