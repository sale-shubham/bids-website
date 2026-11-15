// Every origin this site talks to. All are public (NEXT_PUBLIC_*) and inlined at
// build time, so they must be set per Amplify branch. Components never read
// process.env directly: they import from here.

const trim = (v: string) => v.replace(/\/+$/, '');

// The logged-in app lives on its own subdomain/repo (bids-app). Every link to it
// crosses origins, so it is an absolute <a href>, never `next/link`.
export const APP_URL = trim(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3002');

// REST backend (bids-api): auction teasers, public settings, legal pages and the
// contact form.
export const API_URL = trim(process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000');

// Deep links into the app.
export const appLinks = {
  browse: `${APP_URL}/auctions`,
  login: `${APP_URL}/login`,
  signup: `${APP_URL}/signup`,
  sell: `${APP_URL}/sell/new`,
  auction: (id: string) => `${APP_URL}/auctions/${encodeURIComponent(id)}`,
} as const;
