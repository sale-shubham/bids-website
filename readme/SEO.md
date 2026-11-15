# SEO and metadata

## Single source of values

`src/constants/site.ts` holds `SITE_URL`, `SITE_NAME`, `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_KEYWORDS`, `OG_IMAGE` (`/og-image.png`, 1200x630), `LOGO_IMAGE`, `SITE_ROUTES` and `NAV_LINKS`. The root layout, every page, the sitemap, robots and JSON-LD all read from it, so host, brand and image cannot drift apart.

`NEXT_PUBLIC_SITE_URL` must be the real public origin on every deployed branch. It feeds `metadataBase`, canonical URLs, robots and the sitemap.

## Root layout (`src/app/layout.tsx`)

- `metadataBase`, title with template `%s | NobleBid`, description, keywords, authors, robots (index and follow, generous Google snippet limits), icons, Open Graph and Twitter defaults.
- Viewport `themeColor` is the brand purple.
- Organization and WebSite JSON-LD, rendered once in the layout body so every entry point carries it.

## Per-page metadata

Every `page.tsx` exports `metadata = pageMetadata({ title, description, path })` from `src/lib/seo.ts`. It sets the canonical URL, Open Graph (title with brand suffix, url, image) and the Twitter card. Do not hand-write a `Metadata` object: without `alternates.canonical` a page canonicalises to `/`.

The legal route uses `generateMetadata` and calls `pageMetadata()` per slug; unknown slugs return `{}` and the page 404s.

## Sitemap and robots

- `src/app/sitemap.ts`: native route, built from `SITE_ROUTES` plus `LEGAL_PAGES`. Home has priority 1, marketing pages 0.8, legal pages 0.3. There is no `next-sitemap` dependency.
- `src/app/robots.ts`: allows everything, points at `${SITE_URL}/sitemap.xml`.

## Adding a page

1. Create `src/app/<route>/page.tsx` with `metadata = pageMetadata(...)`.
2. Add the path to `SITE_ROUTES` (and to `NAV_LINKS` if it belongs in the header and footer).
3. Update `README.md` and `readme/ARCHITECTURE.md`.

The auction detail pages live on the app origin and are not part of this sitemap.
