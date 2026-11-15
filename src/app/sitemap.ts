import type { MetadataRoute } from 'next';
import { LEGAL_PAGES, legalPagePath } from '@/constants/legal';
import { SITE_ROUTES, SITE_URL } from '@/constants/site';

// Native App Router sitemap: rendered to a static /sitemap.xml at build time, with
// routes taken from SITE_ROUTES plus the legal-page catalogue.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...SITE_ROUTES.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: route === '/' ? 1 : 0.8,
    })),
    ...LEGAL_PAGES.map(({ slug }) => ({
      url: `${SITE_URL}${legalPagePath(slug)}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
