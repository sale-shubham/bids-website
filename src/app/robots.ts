import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/site';

// Everything on this site is public marketing copy, so crawlers get the lot. The
// logged-in app lives on its own subdomain (bids-app) and ships its own rules.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
