import Image from 'next/image';
import { ArrowRight, Clock, Gavel } from 'lucide-react';
import { Reveal } from '@/components/common/motion';
import type { AuctionTeaser } from '@/lib/api.server';
import { endsInText, formatINR } from '@/lib/format';
import { appLinks } from '@/constants/urls';

function TeaserCard({ auction, now }: { auction: AuctionTeaser; now: number }) {
  const hasBids = auction.bidCount > 0;
  const price = hasBids ? auction.currentBidPaise : auction.startingBidPaise;
  const upcoming = new Date(auction.startTime).getTime() > now;

  return (
    <a
      href={appLinks.auction(auction.id)}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-float"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        {auction.coverImage ? (
          // Cover images come from the API's storage host; they are served as-is
          // (unoptimized) so no image-origin allowlist is needed on this site.
          <Image
            src={auction.coverImage}
            alt={auction.title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <Gavel className="h-10 w-10" aria-hidden />
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium backdrop-blur">
          {auction.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-2 font-semibold leading-snug">{auction.title}</h3>
        <div className="mt-auto flex items-end justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">{hasBids ? 'Current bid' : 'Starting bid'}</p>
            <p className="tnum text-lg font-bold text-primary">{formatINR(price)}</p>
          </div>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {upcoming ? 'Starting soon' : endsInText(auction.endTime, now)}
          </p>
        </div>
      </div>
    </a>
  );
}

// Server-rendered teaser grid. The page passes `null` when the API is down, and the
// whole section disappears (fail soft). Ending-soon auctions lead, then featured,
// de-duplicated, capped at 4 cards.
export function AuctionTeasers({
  featured,
  endingSoon,
  now,
}: {
  featured: AuctionTeaser[];
  endingSoon: AuctionTeaser[];
  now: number;
}) {
  const seen = new Set<string>();
  const items = [...endingSoon, ...featured]
    .filter((a) => (seen.has(a.id) ? false : (seen.add(a.id), true)))
    .slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="live-auctions" className="py-20">
      <div className="container">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Live now</p>
            <h2 id="live-auctions" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Auctions happening right now
            </h2>
          </div>
          <a
            href={appLinks.browse}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all auctions <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((a) => (
            <TeaserCard key={a.id} auction={a} now={now} />
          ))}
        </div>
      </div>
    </section>
  );
}
