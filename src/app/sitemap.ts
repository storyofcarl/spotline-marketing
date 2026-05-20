/**
 * sitemap.xml — generated from the route map. Vertical landing pages are
 * pulled from the content model so new verticals appear automatically.
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { VERTICALS } from '@/content/verticals';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/how-it-works', priority: 0.8 },
    { path: '/examples', priority: 0.8 },
    { path: '/pricing', priority: 0.9 },
    { path: '/about', priority: 0.6 },
    { path: '/book-a-call', priority: 0.7 },
    { path: '/privacy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
  ];

  const verticalPaths = VERTICALS.map((v) => ({
    path: `/for/${v.slug}`,
    priority: 0.9,
  }));

  return [...staticPaths, ...verticalPaths].map((entry) => ({
    url: `${SITE.url}${entry.path === '/' ? '' : entry.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: entry.priority,
  }));
}
