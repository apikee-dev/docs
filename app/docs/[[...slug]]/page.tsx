import { getPageImageUrl, getPageMarkdownUrl, source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { gitConfig, pageUrl, siteName, withBasePath } from '@/lib/shared';
import { pageMetadata } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = withBasePath(getPageMarkdownUrl(page).url);
  const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: siteName, item: pageUrl('/') }];
  if (page.slugs.length > 0) breadcrumbs.push({ '@type': 'ListItem', position: 2, name: 'Documentation', item: pageUrl('/docs') });
  for (let length = 1; length < page.slugs.length; length++) {
    const parent = source.getPage(page.slugs.slice(0, length));
    if (parent) breadcrumbs.push({ '@type': 'ListItem', position: breadcrumbs.length + 1, name: parent.data.title, item: pageUrl(parent.url) });
  }
  breadcrumbs.push({ '@type': 'ListItem', position: breadcrumbs.length + 1, name: page.data.title, item: pageUrl(page.url) });

  return (
    <DocsPage toc={page.data.toc} full={page.data.full} className="docs-article">
      <StructuredData data={{ '@context': 'https://schema.org', '@graph': [
        { '@type': 'TechArticle', headline: page.data.title, description: page.data.description, url: pageUrl(page.url), mainEntityOfPage: pageUrl(page.url), inLanguage: 'en', author: { '@type': 'Organization', name: 'Apikee', url: 'https://github.com/apikee-dev' }, isPartOf: { '@type': 'WebSite', name: siteName, url: pageUrl('/') } },
        { '@type': 'BreadcrumbList', itemListElement: breadcrumbs },
      ] }} />
      <header className="docs-article-header">
        <p className="docs-section-label">APIKEE / {page.slugs[0]?.replaceAll('-', ' ') ?? 'DOCUMENTATION'}</p>
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      </header>
      <div className="docs-page-actions">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${page.path}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return pageMetadata(page.data.title, page.data.description ?? '', page.url, getPageImageUrl(page).url);
}
