import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Gavel,
  PackagePlus,
  Search,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { CtaBand } from '@/components/common/cta-band';
import { Reveal, Stagger, StaggerItem } from '@/components/common/motion';
import { AuctionTeasers } from '@/components/home/auction-teasers';
import { Button } from '@/components/ui/button';
import { appLinks } from '@/constants/urls';
import { getHomeAuctions } from '@/lib/api.server';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Online Auctions in India',
  description:
    'Bid on live auctions, find ending-soon deals and sell your own items on NobleBid, the online auction marketplace.',
  path: '/',
});

// The home page is static; the teaser data is cached for 60 s inside the fetch
// (see getHomeAuctions) and the section is hidden if the API is unreachable.

const VALUE_PROPS = [
  {
    icon: Zap,
    title: 'Real-time bidding',
    text: 'Watch the price and the countdown update live. Every bid is on the board the moment it lands.',
  },
  {
    icon: Timer,
    title: 'Fair endings',
    text: 'Anti-sniping extends the clock when a bid arrives in the final minutes, so the best offer wins, not the fastest finger.',
  },
  {
    icon: BadgeCheck,
    title: 'Transparent fees',
    text: 'Bidding is free. Sellers pay a small commission only when an item sells.',
  },
];

const STEPS = [
  {
    icon: Search,
    title: 'Find an item',
    text: 'Browse live and upcoming auctions, or search by category.',
  },
  { icon: Gavel, title: 'Place your bid', text: 'Bid in real time and watch the countdown.' },
  { icon: Trophy, title: 'Win it', text: 'Highest bid when the clock runs out wins the item.' },
];

export default async function HomePage() {
  const home = await getHomeAuctions();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div aria-hidden className="bg-hero-glow absolute inset-0" />
        <div aria-hidden className="bg-dots absolute inset-0" />
        <div className="container relative flex flex-col items-center py-20 text-center sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-soft backdrop-blur">
            <Gavel className="h-4 w-4 text-primary" aria-hidden />
            India&apos;s online auction marketplace
          </span>
          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">Bid. Win.</span> Sell.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Find one-of-a-kind items, bid in real time, or list your own and let the market set the
            price.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="brand">
              <a href={appLinks.browse}>
                Browse auctions <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={appLinks.sell}>Start selling</a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Free to join &middot; Free to bid &middot; Pay only when you sell
          </p>
        </div>
      </section>

      {/* Live auction teasers: hidden when the API is down or returns nothing. */}
      {home && <AuctionTeasers featured={home.featured} endingSoon={home.endingSoon} now={home.now} />}

      {/* Value props */}
      <section aria-labelledby="why" className="py-20">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Why NobleBid
            </p>
            <h2 id="why" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Auctions, done fairly
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUE_PROPS.map((v) => (
              <StaggerItem key={v.title}>
                <div className="h-full rounded-2xl border bg-card p-6 shadow-soft transition-shadow hover:shadow-elevated">
                  <span className="bg-brand flex h-12 w-12 items-center justify-center rounded-xl text-primary-foreground shadow-brand">
                    <v.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="border-y bg-muted/30 py-20">
        <div className="container">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              How it works
            </p>
            <h2 id="how" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Three steps to your next win
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.title}>
                <div className="relative h-full rounded-2xl border bg-card p-6 shadow-soft">
                  <span className="text-gradient absolute right-5 top-4 text-5xl font-black opacity-30">
                    {i + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              Read the full guide <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <PackagePlus className="h-4 w-4" aria-hidden /> Have something to sell?{' '}
              <a href={appLinks.sell} className="font-semibold text-primary hover:underline">
                Create an auction
              </a>
            </span>
          </Reveal>
        </div>
      </section>

      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  );
}
