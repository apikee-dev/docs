// Serves the static export in out/ the way GitHub Pages does, for local previews and CI.
//
//   npm run build && npm start          # http://localhost:3000
//   PORT=4000 npm start
//
// Honours NEXT_PUBLIC_BASE_PATH: a build made for /docs is served at http://localhost:3000/docs/.
// /path/ serves path/index.html, unknown paths get 404.html with status 404. No dependencies.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve('out');
const port = Number(process.env.PORT ?? 3000);
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff',
};

if (!existsSync(join(root, 'index.html'))) {
  console.error('out/index.html not found. Run npm run build first.');
  process.exit(1);
}

const isFile = (file) => existsSync(file) && statSync(file).isFile();
const send = (res, status, file) => {
  // The search index is extensionless JSON at /api/search.
  const type = types[extname(file)] ?? (file.endsWith(`${sep}api${sep}search`) ? 'application/json' : 'application/octet-stream');
  res.writeHead(status, { 'Content-Type': type });
  createReadStream(file).pipe(res);
};

createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname); } catch { path = '/'; }
  if (basePath && path === basePath) {
    res.writeHead(308, { Location: `${basePath}/` });
    return res.end();
  }
  if (basePath && !path.startsWith(`${basePath}/`)) return send(res, 404, join(root, '404.html'));
  const target = resolve(root, '.' + path.slice(basePath.length));
  if (target !== root && !target.startsWith(root + sep)) return send(res, 404, join(root, '404.html'));
  if (isFile(target)) return send(res, 200, target);
  if (isFile(join(target, 'index.html'))) {
    if (!path.endsWith('/')) {
      res.writeHead(308, { Location: `${path}/` });
      return res.end();
    }
    return send(res, 200, join(target, 'index.html'));
  }
  send(res, 404, join(root, '404.html'));
}).listen(port, () => console.log(`Serving out/ at http://localhost:${port}${basePath}/`));
