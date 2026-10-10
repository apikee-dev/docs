import { getPageImageUrl, source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { socialImage } from '@/lib/og';

export const dynamic = 'force-static';

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return socialImage(page.data.title, page.data.description ?? 'Build with Apikee.');
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
