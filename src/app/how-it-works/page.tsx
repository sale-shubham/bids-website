import { ChevronDown } from 'lucide-react';
import { CtaBand } from '@/components/common/cta-band';
import { PageHero } from '@/components/common/page-hero';
import { getPublicSettings } from '@/lib/api.server';
import { formatBps } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'How it works',
  description:
    'How to bid, how to sell, what it costs and how anti-sniping keeps auctions fair on NobleBid.',
  path: '/how-it-works',
});

const BIDDER_STEPS = [
  ['Create a free account', 'Sign up with your email and verify it with a one-time code.'],
  [
    'Find something you want',
    'Browse live and upcoming auctions, filter by category, condition and price, and add favourites to your watchlist.',
  ],
  [
    'Place your bid',
    'Bid at least the minimum increment above the current price, or enter a maximum bid and let NobleBid bid for you up to that amount. You will see the bid history and countdown update live.',
  ],
  [
    'Win and connect',
    'When the clock ends, the highest bidder wins, as long as the reserve is met. If you used Buy It Now, you have already won. You and the seller then get each other’s contact details to arrange payment and delivery.',
  ],
];

const BIDDING_OPTIONS = [
  [
    'Maximum bids',
    'Enter the most you are willing to pay. NobleBid bids for you, only as much as needed to keep you in the lead, up to your maximum. Other bidders never see your maximum, and if someone else’s maximum is higher, you are told right away.',
  ],
  [
    'Reserve price',
    'Some sellers set a hidden minimum price. The listing shows “Reserve not met” or “Reserve met” so you always know where bidding stands. If bidding ends below the reserve, the item is not sold and nobody pays.',
  ],
  [
    'Buy It Now',
    'Some listings have a fixed price you can pay to win instantly. The option disappears once anyone places a bid.',
  ],
];

const SELLER_STEPS = [
  [
    'Create a listing',
    'Add a title, photos, description, category, condition, starting bid and the schedule.',
  ],
  ['Go live', 'Your auction opens at the start time and bidders compete until it ends.'],
  [
    'Pay the commission',
    'When an item sells, a small commission on the final price is due. Settle it from your dashboard to keep listing.',
  ],
  ['Deliver', 'Contact the winner, agree payment and ship the item.'],
];

const FAQ = [
  ['Is it free to bid?', 'Yes. Creating an account and bidding cost nothing.'],
  ['Can I cancel a bid?', 'No. A bid is a commitment, so bid only what you are happy to pay.'],
  [
    'What is a watchlist?',
    'Tap the heart on any auction to save it. You will get an email or push notification one hour before a watched auction ends.',
  ],
  [
    'Who handles payment and delivery for the item?',
    'The winner and the seller arrange it directly using the contact details NobleBid shares after the auction ends.',
  ],
  [
    'Can a seller edit a listing?',
    'Only until the first bid is placed. After that, the listing is locked so bidders can trust what they bid on.',
  ],
  [
    'How does a maximum bid work?',
    'Enter the most you are willing to pay and NobleBid bids for you, only as much as needed to keep you in the lead, up to your maximum. Your maximum stays private. If two maximums are equal, whoever set theirs first wins.',
  ],
  [
    'What does “Reserve not met” mean?',
    'The seller has set a hidden minimum price that bidding has not reached yet. If the auction ends below the reserve, the item is not sold and nobody pays.',
  ],
  [
    'When does Buy It Now disappear?',
    'As soon as anyone places a bid. Until then, you can pay the fixed Buy It Now price to win the item straight away.',
  ],
  ['What if I have a problem?', 'Use the contact page and our team will get back to you.'],
];

function Steps({ title, steps }: { title: string; steps: string[][] }) {
  return (
    <section className="space-y-4" aria-label={title}>
      <h2 className="text-2xl font-bold">{title}</h2>
      <ol className="space-y-3">
        {steps.map(([head, text], i) => (
          <li key={head} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
            <span className="bg-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-primary-foreground">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{head}</p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Commission rate and anti-sniping window come from GET /settings/public (cached
// 5 min). If the API is down the copy falls back to generic wording.
export default async function HowItWorksPage() {
  const settings = await getPublicSettings();
  const commission = settings ? formatBps(settings.commissionRateBps) : null;
  const snipe = settings?.antiSnipingMinutes;

  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Win something special, or sell something you no longer need"
        description="Whether you are bidding or selling, it takes a few simple steps."
      />

      <div className="container max-w-5xl space-y-16 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <Steps title="If you are bidding" steps={BIDDER_STEPS} />
          <Steps title="If you are selling" steps={SELLER_STEPS} />
        </div>

        <Steps title="Bidding options" steps={BIDDING_OPTIONS} />

        <section className="space-y-4" aria-labelledby="fees">
          <h2 id="fees" className="text-2xl font-bold">
            Fees
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-6 shadow-soft">
              <p className="text-sm text-muted-foreground">Bidders</p>
              <p className="text-gradient mt-1 text-3xl font-extrabold">Free</p>
              <p className="mt-1 text-sm text-muted-foreground">No fee to join, browse or bid.</p>
            </div>
            <div className="rounded-2xl border bg-card p-6 shadow-soft">
              <p className="text-sm text-muted-foreground">Sellers</p>
              <p className="text-gradient mt-1 text-3xl font-extrabold">
                {commission ? `${commission} commission` : 'Small commission'}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Charged on the final price, only when your item sells.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3" aria-labelledby="anti-sniping">
          <h2 id="anti-sniping" className="text-2xl font-bold">
            Anti-sniping: fair endings
          </h2>
          <p className="text-muted-foreground">
            Sniping is placing a bid in the last second so nobody can respond.{' '}
            {snipe
              ? `On NobleBid, if a bid arrives in the final ${snipe} ${snipe === 1 ? 'minute' : 'minutes'}, the auction is extended so everyone gets a chance to answer.`
              : 'On NobleBid, if a bid arrives in the final minutes, the auction is extended so everyone gets a chance to answer.'}{' '}
            The auction only ends once a full quiet period passes with no new bids.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="divide-y rounded-2xl border bg-card shadow-soft">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                  {q}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="pt-2 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
