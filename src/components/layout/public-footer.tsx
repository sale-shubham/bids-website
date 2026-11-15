import Link from 'next/link';
import { BrandLogo } from '@/components/layout/brand-logo';
import { LEGAL_PAGES, legalPagePath } from '@/constants/legal';
import { NAV_LINKS, SITE_NAME } from '@/constants/site';
import { appLinks } from '@/constants/urls';

const linkClass = 'text-muted-foreground transition-colors hover:text-foreground';

export function PublicFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <BrandLogo />
          <p className="max-w-xs text-sm text-muted-foreground">
            India&apos;s auction marketplace: bid in real time, win fairly, sell with confidence.
          </p>
        </div>

        <nav aria-label="Explore" className="space-y-3">
          <h4 className="text-sm font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Get started" className="space-y-3">
          <h4 className="text-sm font-semibold">Get started</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={appLinks.browse} className={linkClass}>
                Browse auctions
              </a>
            </li>
            <li>
              <a href={appLinks.login} className={linkClass}>
                Log in
              </a>
            </li>
            <li>
              <a href={appLinks.signup} className={linkClass}>
                Sign up
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal" className="space-y-3">
          <h4 className="text-sm font-semibold">Legal</h4>
          <ul className="space-y-2 text-sm">
            {LEGAL_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={legalPagePath(p.slug)} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t py-6">
        <p className="container text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
