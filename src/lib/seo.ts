import type { Metadata } from 'next';
import {
  LOGO_IMAGE,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/constants/site';

/**
 * Builds a page's `metadata` export: canonical URL, Open Graph and Twitter card in
 * one call, so a new page cannot ship with a canonical pointing at `/` (the default
 * when `alternates` is omitted) or with OG tags that silently inherit the site title.
 *
 * `title` is the bare page name. The root layout's `title.template` appends the
 * brand for the browser tab, but OG/Twitter titles get no template, so those get the
 * suffix explicitly here. `path` must start with `/`.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const social = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title: social,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: social,
      description,
      images: [OG_IMAGE],
    },
  };
}

/**
 * Organization + WebSite JSON-LD, rendered once in the root layout. Absolute URLs
 * are required here (metadataBase does not apply inside JSON-LD).
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_IMAGE}`,
        description: SITE_DESCRIPTION,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
    ],
  };
}
