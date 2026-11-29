// Mirrors the API's fixed legal-page catalogue
// (bids-api/src/modules/settings/legal-pages.constants.ts). Content is admin-managed
// and fetched from GET /settings/legal/:slug; only the slug and display name live here.
export const LEGAL_PAGES = [
  { slug: 'terms-conditions', name: 'Terms and Conditions' },
  { slug: 'privacy-policy', name: 'Privacy Policy' },
  { slug: 'refund-policy', name: 'Refund Policy' },
  { slug: 'prohibited-items', name: 'Prohibited items' },
] as const;

export type LegalPageSlug = (typeof LEGAL_PAGES)[number]['slug'];

export const LEGAL_PAGE_SLUGS: string[] = LEGAL_PAGES.map((p) => p.slug);

export const legalPagePath = (slug: string) => `/pages/${slug}`;

export const legalPageName = (slug: string) =>
  LEGAL_PAGES.find((p) => p.slug === slug)?.name ?? 'Page';
