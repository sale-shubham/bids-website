// Single source of truth for site-wide SEO values. Imported by the root layout's
// metadata, every per-page `metadata` export, `app/sitemap.ts`, `app/robots.ts`
// and the JSON-LD block, so the canonical host, brand name and OG image can
// never disagree between them.
//
// NEXT_PUBLIC_SITE_URL must be the real public origin in every deployed
// environment: it is what `metadataBase` resolves relative canonical/OG URLs
// against, and what lands in robots.txt and sitemap.xml.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(
  /\/+$/,
  '',
);

export const SITE_NAME = 'NobleBid';

export const SITE_TITLE = 'NobleBid — Online Auctions in India';

export const SITE_DESCRIPTION =
  'NobleBid is an online auction marketplace: bid in real time on one-of-a-kind items, or list your own and let the market set the price.';

export const SITE_KEYWORDS = [
  'NobleBid',
  'online auctions',
  'online auction India',
  'live bidding',
  'bid and win',
  'sell at auction',
  'auction marketplace',
];

// 1200x630 social card; the logo doubles as the Organization image in JSON-LD.
export const OG_IMAGE = '/og-image.png';
export const LOGO_IMAGE = '/logo.png';

// Marketing routes that appear in sitemap.xml. Legal pages (/pages/[slug]) are
// appended from LEGAL_PAGES instead, so adding one to that list indexes it.
export const SITE_ROUTES = ['/', '/how-it-works', '/about', '/contact'];

// Primary navigation, shared by the desktop bar, the mobile menu and the footer.
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
