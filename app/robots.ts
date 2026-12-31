import type { MetadataRoute } from 'next';
import { absoluteUrl, isPreviewDeployment } from '@/lib/seo/config';

export default function robots(): MetadataRoute.Robots {
  // Block crawling of non-production preview/staging deployments
  if (isPreviewDeployment()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: ['/'],
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: ['/admin', '/admin/', '/api', '/api/'],
      },
      // AI Search & Answer-Engine Crawlers (explicitly allowed for public visibility)
      {
        userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot'],
        allow: ['/'],
        disallow: ['/admin', '/admin/', '/api', '/api/'],
      },
      // AI Model Training Crawlers (preserving client's open discovery policy)
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        allow: ['/'],
        disallow: ['/admin', '/admin/', '/api', '/api/'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
