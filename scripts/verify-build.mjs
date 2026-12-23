import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

// Audits the static export that `npm run build` writes to out/.
const root = resolve('out');
const origin = (process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://docs.apikee.dev').replace(/\/$/, '');
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
const site = origin + basePath;
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const read = (file) => readFileSync(file, 'utf8');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1], decode(m[2] ?? m[3])]));
const errors = [];
const check = (test, message) => { if (!test) errors.push(message); };
assert.ok(existsSync(join(root, 'index.html')), 'Run npm run build before auditing the static export.');
const sitemap = [...read(join(root, 'sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]));
const titles = new Set();
const descriptions = new Set();
const canonicalUrls = new Set();
const notFoundPages = /^(404|_not-found|_global-error)(\.html|\/)/;
const htmlFiles = walk(root).filter((file) => file.endsWith('.html') && !notFoundPages.test(relative(root, file).replaceAll('\\', '/')));
const builtFile = (url) => {
  if (url.origin !== origin) return undefined;
  if (basePath && url.pathname !== basePath && !url.pathname.startsWith(basePath + '/')) return undefined;
  const local = decodeURIComponent(url.pathname.slice(basePath.length)).replace(/\/$/, '');
  const target = resolve(root, '.' + local);
  if (target !== root && !target.startsWith(root + sep)) return undefined;
  // A static host serves /path/ from path/index.html and /file.ext from file.ext.
  const candidates = [join(target, 'index.html'), target];
  return candidates.find((file) => existsSync(file) && statSync(file).isFile());
};

for (const file of htmlFiles) {
  const name = relative(root, file).replaceAll('\\', '/');
  const html = read(file);
  const clean = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const tags = [...clean.matchAll(/<(meta|link)\b[^>]*>/g)].map((m) => attrs(m[0]));
  const meta = (key) => tags.filter((a) => a.name === key || a.property === key).map((a) => a.content);
  if (meta('robots').some((value) => value.includes('noindex'))) continue;
  const expected = site + '/' + name.replace(/(^|\/)index\.html$/, '$1');
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  check(title.length > 0 && !titles.has(title), name + ': missing or duplicate title');
  titles.add(title);
  const [description] = meta('description');
  check(Boolean(description) && !descriptions.has(description), name + ': missing or duplicate description');
  descriptions.add(description);
  const canonicals = tags.filter((a) => a.rel === 'canonical');
  check(canonicals.length === 1 && canonicals[0].href === expected, name + ': canonical must be ' + expected);
  canonicalUrls.add(expected);
  check(sitemap.includes(expected), name + ': missing from sitemap');
  check(meta('og:url')[0] === expected, name + ': Open Graph URL does not match canonical');
  for (const key of ['og:title', 'og:description', 'og:site_name', 'og:type', 'og:image', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
    check(meta(key).length === 1 && Boolean(meta(key)[0]), name + ': missing or duplicate ' + key);
  }
  check(meta('twitter:card')[0] === 'summary_large_image', name + ': missing Twitter card');
  check(meta('og:title')[0] === title, name + ': social title differs from title');
  check(meta('og:description')[0] === description, name + ': social description differs from description');
  const image = meta('og:image')[0];
  if (image) {
    const imageFile = builtFile(new URL(image));
    check(Boolean(imageFile), name + ': social image does not exist: ' + image);
    if (imageFile) {
      const png = readFileSync(imageFile);
      check(png.subarray(1, 4).toString() === 'PNG' && png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630, name + ': invalid social image');
    }
  }
  check((clean.match(/<h1\b/g) ?? []).length === 1, name + ': expected one h1');
  check((clean.match(/<main\b/g) ?? []).length === 1, name + ': expected one main landmark');
  check(/<html[^>]*lang="en"/.test(clean), name + ': missing document language');
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  check(schemas.length > 0, name + ': missing structured data');
  for (const [, json] of schemas) {
    try {
      const data = JSON.parse(json);
      const graph = data['@graph'] ?? [data];
      check(data['@context'] === 'https://schema.org', name + ': invalid schema context');
      if (name.startsWith('docs/')) {
        check(graph.some((item) => item['@type'] === 'TechArticle' && item.url === expected), name + ': invalid article data');
        check(graph.some((item) => item['@type'] === 'BreadcrumbList'), name + ': missing breadcrumbs');
      }
    } catch { errors.push(name + ': invalid JSON-LD'); }
  }
  for (const match of clean.matchAll(/<(a|img|link)\b[^>]*>/g)) {
    const a = attrs(match[0]);
    const href = a.href ?? a.src;
    if (!href || /^(data:|mailto:|tel:|javascript:)/.test(href)) continue;
    const url = new URL(href, expected);
    if (url.origin !== origin) continue;
    const target = builtFile(url);
    check(Boolean(target), name + ': missing internal asset/link ' + href);
    if (target && url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      const ids = [...read(target).matchAll(/\bid="([^"]+)"/g)].map((m) => decode(m[1]));
      check(ids.includes(id), name + ': missing anchor ' + href);
    }
  }
}
check(sitemap.length === canonicalUrls.size && new Set(sitemap).size === sitemap.length, 'Sitemap must contain each indexable HTML page exactly once.');
check(sitemap.every((url) => canonicalUrls.has(url)), 'Sitemap includes a noncanonical or nonexistent page.');
check(read(join(root, 'robots.txt')).includes('Sitemap: ' + site + '/sitemap.xml'), 'robots.txt has the wrong sitemap URL.');
check(existsSync(join(root, 'api/search')), 'Missing static search index');
check(existsSync(join(root, '404.html')), 'Missing 404.html, which GitHub Pages serves for unknown paths');
check(existsSync(join(root, '.nojekyll')), 'Missing .nojekyll; without it a branch-based Pages deploy drops the _next/ folder');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log('Verified ' + canonicalUrls.size + ' pages: unique SEO metadata, canonical URLs, social images, structured data, sitemap, internal links, and assets.');
