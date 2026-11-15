import { BadgeCheck, Lock, Timer, Users } from 'lucide-react';
import { CtaBand } from '@/components/common/cta-band';
import { PageHero } from '@/components/common/page-hero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About us',
  description:
    'NobleBid is an online auction marketplace where anyone can bid in real time or sell items to the highest bidder, fairly and transparently.',
  path: '/about',
});

const TRUST = [
  {
    icon: Timer,
    title: 'Fair endings',
    text: 'Anti-sniping extends the clock when a bid lands in the final minutes, so the best offer wins, not the fastest finger.',
  },
  {
    icon: Lock,
    title: 'Secure by design',
    text: 'Verified email accounts, protected sessions and payments handled by a trusted gateway.',
  },
  {
    icon: BadgeCheck,
    title: 'Transparent fees',
    text: 'Bidding is free. Sellers pay a small commission only when an item sells, and you can see the exact rate.',
  },
  {
    icon: Users,
    title: 'Real people',
    text: 'Every seller has a public profile with their history, so you know who you are dealing with.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            About <span className="text-gradient">NobleBid</span>
          </>
        }
        description="NobleBid is an online auction marketplace built for India. Find one-of-a-kind items, bid in real time and win them at a price the market decides."
      />

      <div className="container max-w-4xl space-y-16 py-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">What we do</h2>
          <p className="text-muted-foreground">
            Traditional auctions needed a room, a gavel and a lot of luck with timing. NobleBid puts
            the whole thing online: sellers list an item with photos, a starting bid and a schedule;
            bidders compete live while a countdown ticks; and when the clock runs out the highest
            bid wins. Everything, from notifications to the bid history, updates in real time.
          </p>
          <p className="text-muted-foreground">
            We are a marketplace, not a shop. We never hold stock; we provide the stage, the rules
            and the tools so buyers and sellers can deal with each other directly.
          </p>
        </section>

        <section className="space-y-5" aria-labelledby="trust">
          <h2 id="trust" className="text-2xl font-bold">
            Why people trust NobleBid
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {TRUST.map((t) => (
              <li key={t.title} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
                <span className="bg-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary-foreground shadow-brand">
                  <t.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">{t.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <CtaBand title="Ready to start?" text="Browse what is live right now, or create your free account." />
    </>
  );
}
