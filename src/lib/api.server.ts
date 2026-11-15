// Server-only fetch helpers for the public bids-api endpoints. Every call fails soft
// (returns null) so a backend blip degrades a section instead of failing the page.
// Never import this from a client component.
import DOMPurify from 'isomorphic-dompurify';
import { API_URL } from '@/constants/urls';

async function getJson<T>(path: string, revalidate: number): Promise<T | null> {
  const url = `${API_URL}${path}`;
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) {
      // Logged, not thrown: this runs server-side, so a silent failure would show
      // as an empty section with nothing in the browser. Keep it visible in the log.
      console.error(`[api] ${url} -> ${res.status} ${res.statusText}`);
      return null;
    }
    const body = (await res.json()) as { data?: T };
    return body.data ?? null;
  } catch (err) {
    console.error(`[api] ${url} failed`, err);
    return null;
  }
}

// ---- auctions ---------------------------------------------------------------

export interface AuctionTeaser {
  id: string;
  title: string;
  category: string;
  coverImage: string | null;
  startingBidPaise: number;
  currentBidPaise: number;
  bidCount: number;
  startTime: string;
  endTime: string;
  status: string;
}

export interface HomeAuctions {
  featured: AuctionTeaser[];
  endingSoon: AuctionTeaser[];
  upcoming: AuctionTeaser[];
  /** Server clock (epoch ms) used for "ends in" text; the API's own serverTime when present. */
  now: number;
}

/** GET /auctions/home -> { featured, endingSoon, upcoming, serverTime }. Null if the API is down. */
export async function getHomeAuctions(): Promise<HomeAuctions | null> {
  const data = await getJson<Partial<HomeAuctions> & { serverTime?: string }>('/auctions/home', 60);
  if (!data) return null;
  const list = (v: unknown) => (Array.isArray(v) ? (v as AuctionTeaser[]) : []);
  return {
    featured: list(data.featured),
    endingSoon: list(data.endingSoon),
    upcoming: list(data.upcoming),
    now: (data.serverTime ? Date.parse(data.serverTime) : NaN) || Date.now(),
  };
}

// ---- settings ---------------------------------------------------------------

export interface PublicSettings {
  commissionRateBps: number;
  minIncrementPaise: number;
  antiSnipingMinutes: number;
  categories: string[];
}

/** GET /settings/public. Null when unreachable: pages fall back to generic copy. */
export function getPublicSettings(): Promise<PublicSettings | null> {
  return getJson<PublicSettings>('/settings/public', 300);
}

// ---- legal pages ------------------------------------------------------------

export interface LegalDoc {
  slug: string;
  title: string;
  content: string;
  updatedAt: string | null;
}

// The content is admin-authored rich-text HTML rendered on a PUBLIC route. The API
// stores it verbatim, so a compromised admin session could otherwise inject script
// that runs for every visitor. Sanitize server-side with an allowlist matching the
// admin editor's toolbar: no event handlers, script/style, or unsafe link schemes.
const SANITIZE_CONFIG = {
  ALLOWED_TAGS: [
    'h2',
    'h3',
    'h4',
    'p',
    'br',
    'strong',
    'em',
    'u',
    'ol',
    'ul',
    'li',
    'a',
    'blockquote',
    'span',
  ],
  ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
  ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|#|\/)/i,
};

/** GET /settings/legal/:slug -> { slug, title, content, updatedAt }. Content is sanitized. */
export async function getLegalDoc(slug: string): Promise<LegalDoc | null> {
  const doc = await getJson<LegalDoc>(`/settings/legal/${encodeURIComponent(slug)}`, 300);
  if (!doc) return null;
  return {
    ...doc,
    content:
      typeof doc.content === 'string' ? DOMPurify.sanitize(doc.content, SANITIZE_CONFIG) : '',
  };
}
