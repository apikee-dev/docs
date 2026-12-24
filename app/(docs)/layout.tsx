import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import Link from 'next/link';
import { ArrowUpRight, Package } from 'lucide-react';
import { dockerHubUrl } from '@/lib/packages';

export default function Layout({ children }: { children: React.ReactNode }) {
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
        { title: 'Guides', url: '/getting-started/quickstart', urls: new Set(['/overview', '/getting-started', '/concepts', '/security', '/open-source']) },
        { title: 'SDKs', url: '/sdks' },
        { title: 'Platform', url: '/platform/developer-portal', urls: new Set(['/platform', '/administration']) },
        { title: 'Apps', url: '/apps' },
        { title: 'API reference', url: '/api' },
      ]}
      sidebar={{ footer: <div className="docs-sidebar-resources"><Link href="/sdks#packages"><Package size={15} aria-hidden="true" /> Packages & downloads</Link><a href={dockerHubUrl} target="_blank" rel="noopener noreferrer">Apikee Platform on Docker Hub <ArrowUpRight size={13} aria-hidden="true" /></a></div> }}
      containerProps={{ className: 'docs-notebook' }}
    >
      {children}
    </DocsLayout>
    </>
  );
}
