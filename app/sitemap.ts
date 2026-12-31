import type { MetadataRoute } from 'next';
import { PAGE_LAST_MODIFIED, absoluteUrl } from '@/lib/seo/config';
import { SERVICE_PAGES } from '@/lib/seo/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: PAGE_LAST_MODIFIED.home,
    },
    {
      url: absoluteUrl('/services'),
      lastModified: PAGE_LAST_MODIFIED.servicesHub,
    },
    {
      url: absoluteUrl('/request'),
      lastModified: PAGE_LAST_MODIFIED.request,
    },
    {
      url: absoluteUrl('/worker-register'),
      lastModified: PAGE_LAST_MODIFIED.workerRegister,
    },
    {
      url: absoluteUrl('/privacy'),
      lastModified: PAGE_LAST_MODIFIED.privacy,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICE_PAGES.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: service.lastModified,
  }));

  return [...corePages, ...servicePages];
}
