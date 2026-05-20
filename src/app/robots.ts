/**
 * robots.txt — allows all crawlers, excludes the get-started handoff route,
 * and points at the sitemap.
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/get-started', '/api/'],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
