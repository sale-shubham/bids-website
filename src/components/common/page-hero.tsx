import * as React from 'react';
import { cn } from '@/lib/utils';

// Banner used at the top of the inner marketing pages (how it works, about, contact).
export function PageHero({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  className?: string;
}) {
  return (
    <section className={cn('relative overflow-hidden border-b', className)}>
      <div aria-hidden className="bg-hero-glow absolute inset-0" />
      <div className="container relative py-16 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>
      </div>
    </section>
  );
}
