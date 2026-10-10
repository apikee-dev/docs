export const appName = 'Apikee';
export const siteName = 'Apikee Documentation';
export const appDescription = 'Build with Apikee: API key authentication, scoped access, SDK integration, self-hosting, and API management guides for your services.';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

// Next.js prefixes Link routes itself. Use withBasePath for assets and fetches.
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://docs.apikee.dev').replace(/\/$/, '');
export const siteUrl = `${siteOrigin}${basePath}`;
export const withBasePath = (path: string) => `${basePath}${path}`;
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;
export const pageUrl = (path: string) => absoluteUrl(`${path.replace(/\/$/, '')}/`);
export const gitConfig = { user: 'apikee-dev', repo: 'docs', branch: 'main' };
export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
export const platformUrl = 'https://apikee.dev/';
