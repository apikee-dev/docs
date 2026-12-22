# Apikee documentation

The documentation repository for Apikee, built with Next.js and Fumadocs.
GitHub Actions publishes a standalone Next.js Docker image to GitHub Container Registry.

## Develop

Use Node.js 24 and npm:

```sh
npm ci
npm run dev
npm run lint
npm run types:check
npm run build
npm run verify:build
npm start
```

Local development defaults to the domain root. To build for a different public URL:

```sh
NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com npm run build
NEXT_PUBLIC_SITE_ORIGIN=https://docs.example.com npm run verify:build
```

Environment syntax above is for POSIX shells; in PowerShell set
`$env:NEXT_PUBLIC_SITE_ORIGIN` and `$env:NEXT_PUBLIC_BASE_PATH` before the commands.
Set `NEXT_PUBLIC_BASE_PATH` to a path such as `/help` if serving beneath a URL
prefix. These values are baked into the build, so rebuild when changing them.

## Build and run with Docker

```sh
docker build -t apikee-docs .
docker run --rm -p 3000:3000 apikee-docs
```

Open http://localhost:3000. The image runs as a non-root user and includes the
standalone server, static assets, and public files. It listens on port 3000.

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

Pull requests go to `dev`. Before you open one, run `npm run lint`, `npm run types:check`, `npm run build` and
`npm run verify:build`.

- **Document only what is built.** Every page describes behaviour that exists in the released code. Mark
  planned or partial features as such, and link the code or issue.
- **No real credentials.** Examples use placeholders such as `<your-api-key>` or obviously synthetic values.
- **Security pages.** If a change affects what Apikee protects, update
  `content/docs/security/overview.mdx` in the same pull request.

Report security issues privately, as described in the
[security policy](https://github.com/apikee-dev/.github/blob/main/SECURITY.md).

## License

[MIT](LICENSE)
