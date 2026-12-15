import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import Link from 'next/link';
import { ArrowUpRight, Package } from 'lucide-react';
import { dockerHubUrl } from '@/lib/packages';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { nav, ...options } = baseOptions();
  return (
    <>
      <a className="skip-link" href="#nd-page">Skip to content</a>
    <DocsLayout
      {...options}
      tree={source.getPageTree()}
      nav={{ ...nav, mode: 'top' }}
      tabMode="navbar"
      tabs={[
        { title: 'Guides', url: '/docs/getting-started/quickstart', urls: new Set(['/docs', '/docs/getting-started', '/docs/concepts', '/docs/security', '/docs/open-source']) },
        { title: 'SDKs', url: '/docs/sdks' },
        { title: 'Platform', url: '/docs/platform/developer-portal', urls: new Set(['/docs/platform', '/docs/administration']) },
        { title: 'Apps', url: '/docs/apps' },
        { title: 'API reference', url: '/docs/api' },
      ]}
      sidebar={{ footer: <div className="docs-sidebar-resources"><Link href="/docs/sdks#packages"><Package size={15} aria-hidden="true" /> Packages & downloads</Link><a href={dockerHubUrl} target="_blank" rel="noopener noreferrer">Apikee Platform on Docker Hub <ArrowUpRight size={13} aria-hidden="true" /></a></div> }}
      containerProps={{ className: 'docs-notebook' }}
    >
      {children}
    </DocsLayout>
    </>
  );
}
