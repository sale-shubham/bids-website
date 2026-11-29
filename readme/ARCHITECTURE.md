# Architecture

## Runtime and rendering

- Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4.
- **Server Components by default.** Pages fetch their own data on the server with plain `fetch` and Next's `revalidate` caching. There is no auth, no TanStack Query, no zustand and no axios.
- Client islands (all small leaf components with `'use client'`):
  - `components/layout/public-navbar.tsx`: mobile menu toggle
  - `components/common/theme-toggle.tsx`: light/dark switch (`next-themes`)
  - `components/common/motion.tsx`: scroll-reveal wrappers (`framer-motion`)
  - `components/contact/contact-form.tsx`: contact form, validated with `zod`

## Routes

| Route | Data | Revalidate |
|---|---|---|
| `/` | `GET /auctions/home` | 60 s |
| `/how-it-works` | `GET /settings/public` | 300 s |
| `/about` | none | static |
| `/contact` | none (the form posts to the API from the browser) | static |
| `/pages/[slug]` | `GET /settings/legal/:slug` | 300 s |

Every page fails soft. If the API is down, the home page hides the auction teaser section, how-it-works falls back to generic fee wording, and a legal page shows a "could not load" message.

## Environment variables

Defined in `.env.example`, read only in `src/constants/urls.ts` and `src/constants/site.ts`.

| Variable | Default | Live (Amplify `main`) |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | `https://bidsapi.shubsale.in` |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3002` | `https://bidsapp.shubsale.in` |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://noblebids.shubsale.in` |

## Consumed API endpoints (bids-api)

Response envelope: `{ success, data }`. Errors: `{ success: false, error: { code, message } }`. Paths are referenced here, not re-specified; the source of truth is `../bids-api/src/modules/`.

| Method and path | Caller | Notes |
|---|---|---|
| `GET /auctions/home` | `getHomeAuctions()` in `src/lib/api.server.ts` | `data` is `{ featured, endingSoon, upcoming, serverTime }`, each list holding auction cards (`id`, `title`, `category`, `coverImage`, `startingBidPaise`, `currentBidPaise`, `bidCount`, `startTime`, `endTime`). Money is integer paise |
| `GET /settings/public` | `getPublicSettings()` | `{ commissionRateBps, minIncrementPaise, antiSnipingMinutes, categories }` |
| `GET /settings/legal/:slug` | `getLegalDoc()` | `{ slug, title, content (HTML), updatedAt }`. HTML is sanitized with DOMPurify before render |
| `POST /contact` | `ContactForm` (browser, plain `fetch`, no credentials) | Body `{ name, email, subject, message }`. Limits: name 2-80, subject 3-120, message 10-4000 characters. Rate limited to 5 per hour per IP: HTTP 429 with code `TOO_MANY_REQUESTS`. The API must allow this site's origin in CORS |

## Links to the app

`src/constants/urls.ts` exports `APP_URL` and `appLinks` (`browse`, `login`, `signup`, `sell`, `auction(id)`). They are rendered as plain `<a href>`: the app is a different origin, so `next/link` does not apply.

## Auction teaser cards

`components/home/auction-teasers.tsx` renders up to four cards (ending-soon first, then featured, de-duplicated). Price is `formatINR` of the current bid, or the starting bid when there are no bids. "Ends in" text is computed on the server from the API's `serverTime`, so render stays pure. Cover images use `next/image` with `unoptimized`, so no image-host allowlist is needed.

## Theming

Design tokens are in `src/app/globals.css` (Tailwind 4 `@theme inline`, no `tailwind.config.ts`), copied from `bids-app`: brand purple `#7C3AED`, pink `#DB2777`, amber `#D97706`, with a `.dark` variant. Components use semantic Tailwind classes only (`bg-primary`, `text-muted-foreground`, `bg-brand`, `text-gradient`); raw colors are a bug. Marketing-only utilities in the same file: `bg-hero-glow`, `bg-dots`, `animate-float`. Legal HTML is styled by the `.rich-text` block. Font: Inter via `next/font/google`.

## Design copies from bids-app

Design tokens, logo/favicons/OG image, `components/ui/button.tsx`, `formatINR` and the legal slug list are copied, not shared. The repos are intentionally independent.
