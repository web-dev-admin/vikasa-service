import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { SEO_BRAND, absoluteUrl } from '@/lib/seo/config';
import { buildBreadcrumbOnlyGraph } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Join Our Technician Network in Erode',
  description:
    'Register with Vikasa Services as a carpenter, electrician, plumber, painter, AC technician, or cleaning specialist in Erode and Tamil Nadu.',
  alternates: {
    canonical: absoluteUrl('/worker-register'),
  },
  openGraph: {
    title: 'Join Our Technician Network in Erode | Vikasa Services',
    description:
      'Apply to join Vikasa Services technician network in Erode and Tamil Nadu for coordinator-managed local service jobs.',
    url: absoluteUrl('/worker-register'),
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
    title: 'Join Our Technician Network in Erode | Vikasa Services',
    description:
      'Registration portal for carpenters, electricians, plumbers, painters, and AC technicians in Erode and Tamil Nadu.',
    images: [SEO_BRAND.ogImagePath],
  },
};

const breadcrumbSchema = buildBreadcrumbOnlyGraph([
  { name: 'Home', path: '/' },
  { name: 'Join as a Technician', path: '/worker-register' },
]);

export default function WorkerRegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
