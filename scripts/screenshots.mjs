// Captures the README screenshots of the documentation site.
//
//   npm run build   # then serve .next/standalone as in .github/workflows/screenshots.yml (port 3000)
//   (cd /tmp/pw && npm i playwright@1 && npx playwright install chromium)
//   PLAYWRIGHT_DIR=/tmp/pw/node_modules node scripts/screenshots.mjs   # writes docs/images/*.png
//
// CI runs the same steps in .github/workflows/screenshots.yml and uploads the images.
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

// Playwright is not a dependency of the site; point PLAYWRIGHT_DIR at a folder where it is installed.
const require = createRequire(process.env.PLAYWRIGHT_DIR ? `${process.env.PLAYWRIGHT_DIR}/` : import.meta.url);
const { chromium } = require('playwright');

const BASE = process.env.DOCS_URL ?? 'http://localhost:3000';
const OUT = resolve(import.meta.dirname, '../docs/images');
mkdirSync(OUT, { recursive: true });

const shots = [
  { name: 'home', path: '/', scheme: 'light', viewport: { width: 1280, height: 800 } },
  { name: 'quickstart', path: '/docs/getting-started/quickstart/', scheme: 'light', viewport: { width: 1280, height: 800 } },
  { name: 'architecture', path: '/docs/architecture/', scheme: 'dark', viewport: { width: 1280, height: 800 } },
  { name: 'tutorial-mobile', path: '/docs/learn/space-cantina/', scheme: 'light', viewport: { width: 390, height: 844 } },
];

const browser = await chromium.launch();
for (const s of shots) {
  const page = await browser.newPage({ viewport: s.viewport, colorScheme: s.scheme, deviceScaleFactor: 2 });
  await page.goto(BASE + s.path, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${OUT}/${s.name}.png` });
  console.log(`wrote docs/images/${s.name}.png`);
  await page.close();
}
await browser.close();
