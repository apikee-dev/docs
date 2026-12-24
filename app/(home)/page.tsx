import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Braces, Layers, Rocket, Server, Settings, ShieldCheck, Terminal } from 'lucide-react';
import { SiDotnet, SiGithub, SiNodedotjs, SiOpenjdk, SiPython } from 'react-icons/si';
import { Brand } from '@/components/brand';
import { SearchButton, ThemeToggle } from '@/components/home-controls';
import { StructuredData } from '@/components/structured-data';
import { appDescription, githubUrl, pageUrl, platformUrl, siteName, absoluteUrl } from '@/lib/shared';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('Documentation', appDescription, '/');

const startHere = [
  { title: 'Quickstart', text: 'Install an SDK, issue a key and protect your first endpoint.', href: '/docs/getting-started/quickstart', icon: Rocket, label: 'GETTING STARTED' },
  { title: 'Self-hosting', text: 'Run the Apikee server and the web dashboard with Docker.', href: '/docs/getting-started/self-hosting', icon: Server, label: 'GETTING STARTED' },
  { title: 'Core concepts', text: 'Organizations, projects, environments, clients, keys and scopes.', href: '/docs/concepts', icon: Layers, label: 'CONCEPTS' },
];
const reference = [
  { title: 'REST API', text: 'Projects, clients, endpoints, and the validate endpoint.', href: '/docs/api', icon: Braces, label: 'REFERENCE' },
  { title: 'Configuration', text: 'Every environment variable the server reads.', href: '/docs/getting-started/configuration', icon: Settings, label: 'REFERENCE' },
  { title: 'Security model', text: 'What Apikee protects, what it does not, and the open audit items.', href: '/docs/security/overview', icon: ShieldCheck, label: 'SECURITY' },
];
const more = [
  { title: 'Tutorial: the Space Cantina', href: '/docs/learn/space-cantina' },
  { title: 'Runnable examples', href: '/docs/examples' },
  { title: 'Architecture & hosting', href: '/docs/architecture' },
  { title: 'Web, desktop and mobile apps', href: '/docs/apps' },
  { title: 'Secret scanning', href: '/docs/security/secret-scanning' },
  { title: 'Developer portal', href: '/docs/platform/developer-portal' },
  { title: 'Documentation & OpenAPI', href: '/docs/platform/openapi' },
  { title: 'Analytics & request logs', href: '/docs/platform/analytics' },
  { title: 'Teams & roles', href: '/docs/administration/teams' },
  { title: 'Open source & contributing', href: '/docs/open-source' },
];
const sdks = [
  { name: 'Python', icon: SiPython, frameworks: 'FastAPI · Flask · ASGI', command: 'pip install apikee', slug: 'python' },
  { name: 'Node.js', icon: SiNodedotjs, frameworks: 'Express · Fastify · Hono', command: 'npm install apikee', slug: 'node' },
  { name: 'Java', icon: SiOpenjdk, frameworks: 'Spring Boot', command: 'dev.apikee:apikee-spring', slug: 'java' },
  { name: '.NET', icon: SiDotnet, frameworks: 'ASP.NET Core', command: 'dotnet add package Apikee', slug: 'dotnet' },
];

export default function HomePage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header"><div className="header-inner">
        <Link className="home-brand" href="/" aria-label="Apikee documentation home"><Brand /><span className="brand-label">Docs</span></Link>
        <nav aria-label="Main navigation"><Link href="/docs">Documentation</Link><a href={platformUrl} className="platform-link">Platform <ArrowUpRight size={14} aria-hidden="true" /></a><a href={githubUrl} aria-label="Apikee documentation on GitHub"><SiGithub size={19} aria-hidden="true" /></a><ThemeToggle /></nav>
      </div></header>
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> DOCUMENTATION</p>
            <h1 id="hero-title">Apikee <span>docs</span></h1>
            <p className="hero-description">Guides and references for Apikee, the open-source API key platform. Add an SDK to your API, run the server, call the REST API, and manage keys from the apps.</p>
            <SearchButton />
            <div className="hero-actions"><Link className="button-primary" href="/docs/getting-started/quickstart">Quickstart <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button-text" href="/docs">Browse all docs <BookOpen size={17} aria-hidden="true" /></Link></div>
          </div>
          <div className="code-window" aria-label="Example: protect an Express endpoint with Apikee">
            <div className="code-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>your-api.ts</span><span className="code-language">EXPRESS</span></div>
            <div className="code-install"><Terminal size={15} aria-hidden="true" /><code>npm install apikee</code></div>
            <pre><code><span className="syntax-muted">{'// One middleware. Scoped access.\n'}</span><span className="syntax-purple">import</span>{' { apikeeMiddleware }\n  '}<span className="syntax-purple">from</span>{' '}<span className="syntax-green">{'"apikee/express"'}</span>{';\n\n'}<span className="syntax-muted">{'// Reads APIKEE_SECRET from your environment\n'}</span>{'app.'}<span className="syntax-blue">use</span>{'(apikeeMiddleware());\n\napp.'}<span className="syntax-blue">get</span>{'('}<span className="syntax-green">{'"/v1/users"'}</span>{', (req, res) => {\n  res.'}<span className="syntax-blue">json</span>{'({\n    tenant: req.apikee.tenant\n  });\n});'}</code></pre>
            <div className="code-result"><span><ShieldCheck size={16} aria-hidden="true" /> Your endpoint, protected</span><Link href="/docs/sdks/node">Node.js guide <ArrowRight size={14} aria-hidden="true" /></Link></div>
          </div>
        </section>
        <section className="docs-section" aria-labelledby="start-title">
          <div className="section-heading"><div><p className="eyebrow">START HERE</p><h2 id="start-title">Get Apikee running</h2></div><Link href="/docs">All docs <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <div className="guide-grid">{startHere.map(({ title, text, href, icon: Icon, label }) => <Link className="guide-card" href={href} key={href}><div className="guide-top"><Icon size={23} aria-hidden="true" /><ArrowUpRight size={18} aria-hidden="true" /></div><span className="card-eyebrow">{label}</span><h3>{title}</h3><p>{text}</p></Link>)}</div>
        </section>
        <section className="docs-section" aria-labelledby="reference-title">
          <div className="section-heading"><div><p className="eyebrow">LOOK IT UP</p><h2 id="reference-title">Reference</h2></div></div>
          <div className="guide-grid">{reference.map(({ title, text, href, icon: Icon, label }) => <Link className="guide-card" href={href} key={href}><div className="guide-top"><Icon size={23} aria-hidden="true" /><ArrowUpRight size={18} aria-hidden="true" /></div><span className="card-eyebrow">{label}</span><h3>{title}</h3><p>{text}</p></Link>)}</div>
        </section>
        <section className="docs-section sdk-section" aria-labelledby="sdks-title">
          <div className="section-heading"><div><p className="eyebrow">SDKS</p><h2 id="sdks-title">Pick your language</h2></div><Link href="/docs/sdks">Compare the SDKs <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <div className="sdk-grid">{sdks.map(({ name, icon: Icon, frameworks, command, slug }) => <Link className="sdk-card" href={`/docs/sdks/${slug}`} key={slug}><Icon size={30} aria-hidden="true" /><h3>{name}<ArrowUpRight size={16} aria-hidden="true" /></h3><p>{frameworks}</p><code>{command}</code></Link>)}</div>
        </section>
        <section className="platform-section" aria-labelledby="more-title">
          <div><p className="eyebrow">MORE GUIDES</p><h2 id="more-title">Everything else</h2><p>A tutorial, runnable examples, architecture, apps, secret scanning, the developer portal, analytics, team management and how to contribute.</p></div>
          <nav aria-label="More guides">{more.map(({ title, href }) => <Link href={href} key={href}>{title} <ArrowRight size={16} aria-hidden="true" /></Link>)}</nav>
        </section>
      </main>
      <footer className="site-footer"><Link href="/" aria-label="Apikee documentation home"><Brand /></Link><p>The open-source API key platform.</p><nav aria-label="Footer navigation"><a href={githubUrl}>Contribute on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/docs">Documentation</Link></nav></footer>
      <StructuredData data={{ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': `${pageUrl('/')}#organization`, name: 'Apikee', url: platformUrl, logo: absoluteUrl('/logo/icon.png'), sameAs: ['https://github.com/apikee-dev'] }, { '@type': 'WebSite', '@id': `${pageUrl('/')}#website`, name: siteName, url: pageUrl('/'), description: appDescription, inLanguage: 'en', publisher: { '@id': `${pageUrl('/')}#organization` } }] }} />
    </div>
  );
}
