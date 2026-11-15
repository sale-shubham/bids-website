'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/common/theme-toggle';
import { BrandLogo } from '@/components/layout/brand-logo';
import { Button } from '@/components/ui/button';
import { NAV_LINKS } from '@/constants/site';
import { appLinks } from '@/constants/urls';

// Client island: only the mobile menu toggle needs state. App links (Browse, Log in,
// Sign up) are plain <a> tags because the app is a different origin.
export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <BrandLogo />

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <a href={appLinks.login}>Log in</a>
          </Button>
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <a href={appLinks.browse}>Browse auctions</a>
          </Button>
          <Button asChild variant="brand" className="hidden sm:inline-flex">
            <a href={appLinks.signup}>Sign up</a>
          </Button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t bg-background lg:hidden">
          <nav aria-label="Mobile" className="container flex flex-col gap-1 py-3">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 grid gap-2 border-t pt-3">
              <Button asChild variant="outline">
                <a href={appLinks.browse}>Browse auctions</a>
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="ghost">
                  <a href={appLinks.login}>Log in</a>
                </Button>
                <Button asChild variant="brand">
                  <a href={appLinks.signup}>Sign up</a>
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
