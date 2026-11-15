import { Reveal } from '@/components/common/motion';
import { Button } from '@/components/ui/button';
import { appLinks } from '@/constants/urls';

// Closing call-to-action used at the bottom of the landing and inner pages.
export function CtaBand({
  title = 'Ready to place your first bid?',
  text = 'Create a free account in a minute. Bidding costs nothing, and sellers pay only when an item sells.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="pb-20">
      <div className="container">
        <Reveal>
          <div className="bg-grid relative overflow-hidden rounded-3xl px-6 py-14 text-center text-primary-foreground shadow-brand sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">{text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary">
                <a href={appLinks.signup}>Sign up free</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
              >
                <a href={appLinks.browse}>Browse auctions</a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
