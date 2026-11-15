import Image from 'next/image';
import Link from 'next/link';
import { SITE_NAME } from '@/constants/site';
import { cn } from '@/lib/utils';

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('inline-flex items-center gap-2', className)} aria-label={SITE_NAME}>
      <Image src="/logo.png" alt="" width={36} height={36} priority className="h-9 w-9 rounded-lg" />
      <span className="text-gradient text-xl font-extrabold tracking-tight">{SITE_NAME}</span>
    </Link>
  );
}
