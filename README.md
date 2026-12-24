# Apikee documentation

[![Documentation](https://github.com/apikee-dev/docs/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/apikee-dev/docs/actions/workflows/docs.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Apikee: API key management and developer SDKs.** Open source under the [MIT licence](LICENSE), and contributions are welcome.

Source of the Apikee documentation site at [apikee.com/docs](https://apikee.com/docs), built with
Next.js and Fumadocs. The build is a **fully static site** (plain HTML, CSS, JS and JSON in `out/`)
that GitHub Actions deploys to **GitHub Pages** and also ships as a small nginx image,
`ghcr.io/apikee-dev/apikee-docs`.

**[Read the docs](https://apikee.com/docs)** · **[Tutorial](https://apikee.com/docs/learn/space-cantina)** · **[Architecture](https://apikee.com/docs/architecture)** · **[Contributing](CONTRIBUTING.md)**

| Home | Quickstart |
| --- | --- |
| ![Documentation home page](docs/images/home.png) | ![Quickstart page with code tabs for each SDK](docs/images/quickstart.png) |
| **Architecture (dark theme)** | **Tutorial on a phone** |
| ![Architecture overview page in the dark theme](docs/images/architecture.png) | ![The Space Cantina tutorial on a phone-sized screen](docs/images/tutorial-mobile.png) |

## Contents

- [Local development](#local-development)
- [Build the static site](#build-the-static-site)
- [Configuration](#configuration)
- [Deploy to GitHub Pages](#deploy-to-github-pages)
- [Run with Docker](#run-with-docker)
- [Host anywhere else](#host-anywhere-else)
- [Continuous integration](#continuous-integration)
- [Project structure](#project-structure)
- [SEO and build verification](#seo-and-build-verification)
- [Contributing](#contributing)

## Local development

Prerequisites: Node.js 24 and npm.

```sh
cp .env.example .env   # optional: defaults work for local development
npm ci
npm run dev            # http://localhost:3000 with hot reload
```

The build fetches badge images from img.shields.io to read their size, so it needs internet access.

## Build the static site

```sh
npm run build          # writes the static site to out/
npm run verify:build   # SEO, sitemap, link and asset checks on out/
npm start              # serves out/ at http://localhost:3000, as GitHub Pages would
```

`npm run build` runs `next build` with `output: 'export'`. Every route is rendered at build time:

| Output in `out/` | What it is |
| --- | --- |
| `index.html`, `docs/**/index.html` | Landing page and every documentation page |
| `404.html` | Not-found page; GitHub Pages and the nginx image serve it for unknown paths |
| `api/search` | Prebuilt Orama search index, loaded by the browser (search needs no server) |
| `og/**/image.png` | 1200×630 social images, one per page |
| `llms.txt`, `llms-full.txt`, `llms.mdx/docs/**/content.md` | Plain-text and Markdown copies for AI tools |
| `sitemap.xml`, `robots.txt`, `manifest.webmanifest` | Crawler and browser metadata |
| `_next/static/` | Hashed JS, CSS and fonts |
| `.nojekyll` | Stops Jekyll from dropping `_next/` on branch-based Pages deploys |

There is no server code to run: upload `out/` to any static host. `npm start` runs
[`scripts/serve.mjs`](scripts/serve.mjs), a dependency-free preview server that serves
`/path/` from `path/index.html`, returns `404.html` for unknown paths and honours the base path.

## Configuration

Two settings are read at build time and listed in [`.env.example`](.env.example). They are baked
into the HTML, so rebuild after changing them.

| Variable | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_ORIGIN` | `https://docs.apikee.dev` | Public origin (no path) for canonical URLs, sitemap, Open Graph tags and `llms.txt` |
| `NEXT_PUBLIC_BASE_PATH` | empty | URL prefix when the site is not served from the domain root, e.g. `/docs` |

Examples:

```sh
# Custom domain at the root
NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com npm run build

# GitHub Pages project site: https://apikee-dev.github.io/docs/
NEXT_PUBLIC_SITE_ORIGIN=https://apikee-dev.github.io NEXT_PUBLIC_BASE_PATH=/docs npm run build
NEXT_PUBLIC_SITE_ORIGIN=https://apikee-dev.github.io NEXT_PUBLIC_BASE_PATH=/docs npm run verify:build
NEXT_PUBLIC_BASE_PATH=/docs npm start   # http://localhost:3000/docs/
```

Pass the same values to `verify:build` that you built with. That syntax is for POSIX shells; in
PowerShell set `$env:NEXT_PUBLIC_SITE_ORIGIN` and `$env:NEXT_PUBLIC_BASE_PATH` first. In Git Bash
on Windows, also set `MSYS_NO_PATHCONV=1`, or Git Bash rewrites `/docs` into a Windows path.

Pages live at the root of the app, so with a base path of `/docs` the URLs are `/docs/<page>/`,
for example `/docs/getting-started/quickstart/`. The home page is `/`, the overview `/overview/`.

## Deploy to GitHub Pages

The **Documentation** workflow deploys `main` to GitHub Pages after the checks pass.

One-time setup, by a repository admin:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. Optional, for a custom domain: enter it under **Settings → Pages → Custom domain** and add the
   DNS record GitHub shows. No `CNAME` file is needed with Actions deployments.
3. Push to `main`, or run the workflow by hand from the **Actions** tab on `main`.

The `pages-build` job reads the site URL from the Pages settings with `actions/configure-pages`.
You don't set the origin or base path for Pages yourself:

| Pages setting | Built for | Docs URL |
| --- | --- | --- |
| No custom domain | origin `https://apikee-dev.github.io`, base path `/docs` | `https://apikee-dev.github.io/docs/docs/` |
| Custom domain `docs.apikee.dev` | origin `https://docs.apikee.dev`, base path empty | `https://docs.apikee.dev/docs/` |

The job then runs `verify:build` against that URL, uploads `out/` and `pages-deploy` publishes it
to the `github-pages` environment. Deployments run one at a time; a newer push waits for the
current one rather than cancelling it.

If the `Configure Pages` step fails with "Get Pages site failed", Pages is not enabled with the
**GitHub Actions** source yet (step 1).

## Run with Docker

The image builds the same static site and serves it with unprivileged nginx on port 3000.

```sh
cp .env.example .env
docker compose up --build        # or:
docker build -t apikee-docs .
docker run --rm -p 3000:3000 apikee-docs
```

Open http://localhost:3000. The image build runs `npm run build` and `npm run verify:build`, so a
broken link fails the build. The runtime image holds only nginx, its config
([`docker/nginx.conf`](docker/nginx.conf)) and `out/`. It runs as a non-root user and has a Docker
`HEALTHCHECK` on the site root.

For another public URL or a prefix, pass build arguments:

```sh
docker build \
  --build-arg NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com \
  --build-arg NEXT_PUBLIC_BASE_PATH=/help \
  -t apikee-docs .
```

Pushes to `main` publish `ghcr.io/apikee-dev/apikee-docs` for `linux/amd64` and `linux/arm64`, tagged
`latest`, the package version and `sha-<short-sha>`, with SBOM and provenance. No registry secrets are
needed: the workflow uses its `GITHUB_TOKEN`. Make the package public in its package settings to allow
unauthenticated pulls. Publishing an image does not deploy a container; run it behind your
domain's reverse proxy.

The image's URL comes from the repository variables `DOCS_SITE_URL` (an origin, no path) and
`DOCS_BASE_PATH`, defaulting to `https://docs.apikee.dev` and empty. They don't affect GitHub Pages.

## Host anywhere else

`out/` works on any static host (Netlify, Cloudflare Pages, S3 and CloudFront, a plain web server).
Build with that host's origin and base path, upload the folder, and configure the host to:

- serve `path/index.html` for `/path/`, and redirect `/path` to `/path/`;
- serve `404.html` with status 404 for unknown paths;
- not block `/_next/`, which holds the scripts, styles and fonts.

## Continuous integration

[`.github/workflows/docs.yml`](.github/workflows/docs.yml), on every pull request and push to `main`:

| Job | Runs on | Does |
| --- | --- | --- |
| `validate` | pull requests, `main` | `npm ci`, `npm audit`, lint, type check, build, `verify:build` |
| `docker-build` | pull requests | Builds the image for `linux/amd64` without pushing |
| `pages-build` | `main` | Builds `out/` for the Pages URL, verifies it, uploads the Pages artifact |
| `pages-deploy` | `main` | Deploys the artifact to GitHub Pages |
| `docker` | `main` | Builds and pushes the multi-platform image to GHCR |

[`.github/workflows/screenshots.yml`](.github/workflows/screenshots.yml) builds the site, serves it with
`npm start` and captures the README screenshots with Playwright. Manual runs commit the images to `docs/images/`.

## Project structure

```
content/docs/        MDX pages and sidebar order (meta.json)
app/                 Next.js routes: home page, docs layout, search index, OG images, sitemap, robots, llms.txt
components/          MDX components, brand, search and structured data
lib/                 Site identity, public URL helpers and SEO metadata
public/              Logos, favicon, .nojekyll and other files copied as-is into out/
scripts/             verify-build.mjs (checks on out/), serve.mjs (static preview), screenshots.mjs
docker/nginx.conf    nginx config for the Docker image
docs/images/         README screenshots (regenerated by the Screenshots workflow)
Dockerfile           Multi-stage image: deps -> static build and checks -> non-root nginx
compose.yaml         Builds and runs the image locally
```

Content and branding:

- `content/docs/`: MDX articles and sidebar ordering.
- `app/(home)/page.tsx`: documentation landing page.
- `app/global.css`: the platform's ocean palette and Fumadocs theme.
- `app/landing.css`: responsive landing page styles.
- `public/logo/`, `public/favicon.ico`: original assets copied from the platform.
- `lib/shared.ts`: site identity, source repository, and public URL helpers (`withBasePath`, `absoluteUrl`).
- `lib/seo.ts`: canonical URLs, titles, descriptions, Open Graph, and Twitter metadata.

DM Sans, DM Mono, and Bricolage Grotesque match the platform. Next.js downloads the fonts at build
time and serves them with the site.

When adding a route, keep it static: route handlers need `export const dynamic = 'force-static'`, and
dynamic segments need `generateStaticParams`. Anything that needs a server at request time
(cookies, headers, rewrites, middleware, server actions) breaks `output: 'export'`. Links through
`next/link` get the base path automatically; for raw URLs to assets or fetches, use `withBasePath`.

## SEO and build verification

Every article has a unique title and description, a canonical URL, a generated 1200×630 social
image, TechArticle and breadcrumb structured data, and static HTML. The home page includes
Organization and WebSite structured data. Sitemap entries come from the content loader; no invented
modification dates are emitted.

`npm run verify:build` reads `out/` and checks each indexable page for a unique title and description,
a canonical URL that matches the sitemap, Open Graph and Twitter tags, a valid social image, one `h1`
and one `main`, valid JSON-LD, and working internal links and anchors. It also checks `robots.txt`,
the search index, `404.html` and `.nojekyll`. It runs in CI, in the Pages build and in the Docker build.

Crawlers only read `robots.txt` at an origin's root. With a base path (such as a GitHub Pages
project site), submit the full sitemap URL to search engines instead.

## Contributing

Pull requests go to `main`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the writing rules and the checks to run.
Report security issues privately, as described in the
[security policy](https://github.com/apikee-dev/.github/blob/main/SECURITY.md).

## License

[MIT](LICENSE)
