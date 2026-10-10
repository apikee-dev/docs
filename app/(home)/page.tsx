import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Braces, KeyRound, Layers, Server, ShieldCheck, Terminal } from 'lucide-react';
import { SiDotnet, SiGithub, SiNodedotjs, SiOpenjdk, SiPython } from 'react-icons/si';
import { Brand } from '@/components/brand';
import { SearchButton, ThemeToggle } from '@/components/home-controls';
import { StructuredData } from '@/components/structured-data';
import { appDescription, githubUrl, pageUrl, platformUrl, siteName, absoluteUrl } from '@/lib/shared';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('API key authentication & SDK guides', appDescription, '/');

const guides = [
  { title: 'Understand the building blocks', text: 'Workspaces, projects, clients, keys, and the scopes that connect them.', href: '/docs/concepts', icon: Layers, label: 'CORE CONCEPTS' },
  { title: 'Run it on your infrastructure', text: 'Deploy the platform, configure your instance, and invite your team.', href: '/docs/getting-started/self-hosting', icon: Server, label: 'SELF-HOSTING' },
  { title: 'Build against the REST API', text: 'Manage clients, issue keys, register endpoints, and query request logs.', href: '/docs/api', icon: Braces, label: 'API REFERENCE' },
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
            <p className="eyebrow"><span /> THE APIKEE DEVELOPER DOCS</p>
            <h1 id="hero-title">Your API.<br />Access, <span>under control.</span></h1>
            <p className="hero-description">From your first API key to a platform your team can run. Integrate an SDK, define access, and build with Apikee.</p>
            <div className="hero-actions"><Link className="button-primary" href="/docs/getting-started/quickstart">Start building <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button-text" href="/docs">Explore the docs <BookOpen size={17} aria-hidden="true" /></Link></div>
            <SearchButton /><p className="hero-note"><ShieldCheck size={15} aria-hidden="true" /> Open source. Self-hosted. Built for your stack.</p>
          </div>
          <div className="code-window" aria-label="Example: protect an Express endpoint with Apikee">
            <div className="code-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>your-api.ts</span><span className="code-language">EXPRESS</span></div>
            <div className="code-install"><Terminal size={15} aria-hidden="true" /><code>npm install apikee</code></div>
            <pre><code><span className="syntax-muted">{'// One middleware. Scoped access.\n'}</span><span className="syntax-purple">import</span>{' { apikeeMiddleware }\n  '}<span className="syntax-purple">from</span>{' '}<span className="syntax-green">{'"apikee/express"'}</span>{';\n\n'}<span className="syntax-muted">{'// Reads APIKEE_SECRET from your environment\n'}</span>{'app.'}<span className="syntax-blue">use</span>{'(apikeeMiddleware());\n\napp.'}<span className="syntax-blue">get</span>{'('}<span className="syntax-green">{'"/v1/users"'}</span>{', (req, res) => {\n  res.'}<span className="syntax-blue">json</span>{'({\n    tenant: req.apikee.tenant\n  });\n});'}</code></pre>
            <div className="code-result"><span><ShieldCheck size={16} aria-hidden="true" /> Your endpoint, protected</span><Link href="/docs/sdks/node">Node.js guide <ArrowRight size={14} aria-hidden="true" /></Link></div>
          </div>
        </section>
        <section className="docs-section" aria-labelledby="guides-title">
          <div className="section-heading"><div><p className="eyebrow">FIND YOUR STARTING POINT</p><h2 id="guides-title">A clear path from here.</h2></div><Link href="/docs/getting-started/quickstart">Follow the quickstart <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <div className="guide-grid">{guides.map(({ title, text, href, icon: Icon, label }) => <Link className="guide-card" href={href} key={href}><div className="guide-top"><Icon size={23} aria-hidden="true" /><ArrowUpRight size={18} aria-hidden="true" /></div><span className="card-eyebrow">{label}</span><h3>{title}</h3><p>{text}</p></Link>)}</div>
        </section>
        <section className="docs-section sdk-section" aria-labelledby="sdks-title">
          <div className="section-heading"><div><p className="eyebrow">USE THE TOOLS YOU KNOW</p><h2 id="sdks-title">One approach. Your language.</h2></div><Link href="/docs/sdks">Compare the SDKs <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <div className="sdk-grid">{sdks.map(({ name, icon: Icon, frameworks, command, slug }) => <Link className="sdk-card" href={`/docs/sdks/${slug}`} key={slug}><Icon size={30} aria-hidden="true" /><h3>{name}<ArrowUpRight size={16} aria-hidden="true" /></h3><p>{frameworks}</p><code>{command}</code></Link>)}</div>
        </section>
        <section className="platform-section" aria-labelledby="platform-title">
          <div><p className="eyebrow"><KeyRound size={15} aria-hidden="true" /> BEYOND THE FIRST KEY</p><h2 id="platform-title">Bring your API operations together.</h2><p>Give your team a shared place to manage access, publish documentation, and understand usage.</p></div>
          <nav aria-label="Platform guides"><Link href="/docs/platform/developer-portal">Developer portal <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/docs/platform/openapi">Documentation & OpenAPI <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/docs/platform/analytics">Analytics & request logs <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/docs/administration/teams">Teams & roles <ArrowRight size={16} aria-hidden="true" /></Link></nav>
        </section>
      </main>
      <footer className="site-footer"><Link href="/" aria-label="Apikee documentation home"><Brand /></Link><p>The open-source API key platform.</p><nav aria-label="Footer navigation"><a href={githubUrl}>Contribute on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/docs">Documentation</Link></nav></footer>
      <StructuredData data={{ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': `${pageUrl('/')}#organization`, name: 'Apikee', url: platformUrl, logo: absoluteUrl('/logo/icon.png'), sameAs: ['https://github.com/apikee-dev'] }, { '@type': 'WebSite', '@id': `${pageUrl('/')}#website`, name: siteName, url: pageUrl('/'), description: appDescription, inLanguage: 'en', publisher: { '@id': `${pageUrl('/')}#organization` } }] }} />
    </div>
  );
}
