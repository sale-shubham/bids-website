import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LEGAL_PAGES, LEGAL_PAGE_SLUGS, legalPageName, legalPagePath } from '@/constants/legal';
import { SITE_NAME } from '@/constants/site';
import { getLegalDoc } from '@/lib/api.server';
import { pageMetadata } from '@/lib/seo';

// Admin-managed legal pages, server-rendered from GET /settings/legal/:slug. The
// page set is fixed in code (the admin edits content only), so an unknown slug 404s.
export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LEGAL_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!LEGAL_PAGE_SLUGS.includes(slug)) return {};
  const name = legalPageName(slug);
  return pageMetadata({
    title: name,
    description: `${name} for ${SITE_NAME}, the online auction marketplace.`,
    path: legalPagePath(slug),
  });
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!LEGAL_PAGE_SLUGS.includes(slug)) notFound();

  const doc = await getLegalDoc(slug);
  const title = doc?.title ?? legalPageName(slug);

  return (
    <div className="container max-w-3xl py-14 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      {doc?.updatedAt && (
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated{' '}
          {new Date(doc.updatedAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </p>
      )}
      <div className="mt-8">
        {doc === null ? (
          <p className="text-sm text-muted-foreground">
            Could not load this page right now. Please try again later.
          </p>
        ) : doc.content ? (
          // Already sanitized server-side in getLegalDoc(). Typography: `.rich-text`.
          <div className="rich-text" dangerouslySetInnerHTML={{ __html: doc.content }} />
        ) : (
          <p className="text-sm text-muted-foreground">This page has not been published yet.</p>
        )}
      </div>
    </div>
  );
}
