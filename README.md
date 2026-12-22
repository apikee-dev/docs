# Apikee documentation

[![Documentation](https://github.com/apikee-dev/docs/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/apikee-dev/docs/actions/workflows/docs.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Source of the Apikee documentation site at [apikee.com/docs](https://apikee.com/docs), built with
Next.js and Fumadocs. GitHub Actions publishes it as a standalone Next.js image,
`ghcr.io/apikee-dev/apikee-docs`.

## Quick start with Docker

```sh
cp .env.example .env
docker compose up --build
```

Open http://localhost:3000. The image build runs the production build and the same link and SEO checks as CI.

## Local development

Prerequisites: Node.js 24 and npm.

```sh
cp .env.example .env   # optional: defaults work for local development
npm ci
npm run dev            # http://localhost:3000 with hot reload
```

Checks (CI runs all of them):

```sh
npm run lint
npm run types:check
npm run build
npm run verify:build
npm start              # serve the production build
```

The build fetches badge images from img.shields.io to read their size, so it needs internet access.

## Project structure

```
content/docs/        MDX pages and sidebar order (meta.json)
app/                 Next.js routes: home page, docs layout, search API, OG images, sitemap, robots, llms.txt
components/          MDX components, brand, search and structured data
lib/                 Site identity, public URL helpers and SEO metadata
public/              Logos, favicon and static assets
scripts/             verify-build.mjs: SEO, link and asset checks on the standalone build
Dockerfile           Multi-stage image: deps -> build -> non-root standalone runner
compose.yaml         Builds and runs the site locally
```

## Configuration

Both settings are read at build time and listed in [`.env.example`](.env.example):

| Variable | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_ORIGIN` | `https://docs.apikee.dev` | Public origin for canonical URLs, sitemap and metadata |
| `NEXT_PUBLIC_BASE_PATH` | empty | URL prefix such as `/help` when not served from the root |

To build for another public URL:

```sh
NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com npm run build
NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com npm run verify:build
```

That syntax is for POSIX shells; in PowerShell set
`$env:NEXT_PUBLIC_SITE_ORIGIN` and `$env:NEXT_PUBLIC_BASE_PATH` before the commands.
These values are baked into the build, so rebuild when changing them.

## Build and run with Docker

```sh
docker build -t apikee-docs .
docker run --rm -p 3000:3000 apikee-docs
# or: docker compose up --build
```

The image runs as a non-root user and includes the
standalone server, static assets, and public files. It listens on port 3000 and has a Docker `HEALTHCHECK` on the site root.

The default public origin for canonical URLs and metadata is
`https://docs.apikee.dev`. Override it when building for another host:

```sh
docker build --build-arg NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com -t apikee-docs .
```

For a URL prefix, also pass `--build-arg NEXT_PUBLIC_BASE_PATH=/help`.
Route your public domain to the container through your reverse proxy.

## Publish from GitHub Actions

No registry secrets are required; the workflow publishes to
`ghcr.io/apikee-dev/apikee-docs` using its `GITHUB_TOKEN`. Make the package public
in GitHub package settings to allow unauthenticated pulls. Optionally set
repository variables `DOCS_SITE_URL` (an origin such as
`https://docs.example.com`, without a path) and `DOCS_BASE_PATH` (empty by
default). Both validation and Docker builds use these values.

The **Documentation** workflow installs from the lockfile, lints, type-checks,
builds, and audits SEO and local links. After validation, pushes to `main` and
`dev` build and publish `ghcr.io/apikee-dev/apikee-docs` for `linux/amd64` and
`linux/arm64`, with GitHub Actions caching, SBOM, and provenance enabled.
Pull requests run validation without publishing. Manual runs publish only when
the selected branch is `main` or `dev`.

- `main`: `latest`, the package version, and `sha-<short-sha>`.
- `dev`: `dev`, `<package-version>-dev.<run-number>`, and `sha-<short-sha>`.

Publishing an image does not deploy a running container. Pull the published
image on your Docker host and run it behind your domain's reverse proxy.

## Content and branding

- `content/docs/`: MDX articles and sidebar ordering.
- `app/(home)/page.tsx`: documentation landing page.
- `app/global.css`: the platform's ocean palette and Fumadocs theme.
- `app/landing.css`: responsive landing page styles.
- `public/logo/`, `public/favicon.ico`: original assets copied from the platform.
- `lib/shared.ts`: site identity, source repository, and public URL helpers.
- `lib/seo.ts`: canonical URLs, titles, descriptions, Open Graph, and Twitter metadata.

DM Sans, DM Mono, and Bricolage Grotesque match the platform. Next.js downloads
the fonts at build time and serves them locally with the website.

## SEO and build verification

Every article has a unique title and description, a canonical URL, a generated
1200×630 social image, TechArticle and breadcrumb structured data, and static
HTML. The home page includes Organization and WebSite structured data.
Sitemap entries come from the content loader; no invented modification dates
are emitted. Search and Markdown endpoints are generated during the build.

`npm run verify:build` checks the standalone build's indexable HTML pages,
metadata, structured data, sitemap coverage, social images, internal links,
and assets. It runs during CI validation and inside the Docker build.

The site serves `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, and
`llms.txt`. Crawlers only honor robots.txt at an origin's root. If using a URL
prefix, submit the full sitemap URL to search engines or configure your reverse
proxy to serve robots.txt at `/robots.txt`.
Do not block `_next` assets; crawlers need them to render the site.

## Contributing

Pull requests go to `dev`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the writing rules and the checks to run.
Report security issues privately, as described in the
[security policy](https://github.com/apikee-dev/.github/blob/main/SECURITY.md).

## License

[MIT](LICENSE)
