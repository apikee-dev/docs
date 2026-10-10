import { getPageMarkdownUrl, source } from '@/lib/source';
import { absoluteUrl, appDescription, siteName } from '@/lib/shared';

export const dynamic = 'force-static';

export async function GET() {
  const pages = source.getPages().map((page) => `- [${page.data.title}](${absoluteUrl(getPageMarkdownUrl(page).url)}): ${page.data.description ?? ''}`);
  return new Response(`# ${siteName}\n\n> ${appDescription}\n\n## Documentation\n\n${pages.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
