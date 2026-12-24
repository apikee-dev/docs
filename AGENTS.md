# AGENTS.md — Apikee documentation

This file orients AI coding agents (and humans) working in this repository.

## What this project is

The Apikee documentation site ([apikee.com/docs](https://apikee.com/docs)): Next.js with
Fumadocs, MDX content, built as a fully static site (`out/`) that deploys to GitHub Pages and
ships as an nginx Docker image (`ghcr.io/apikee-dev/apikee-docs`).
It documents the server, the four SDKs, the apps and the architecture.

## Build, test, lint

Node.js 24 and npm. CI runs all of these on every pull request, plus a Docker build.

```bash
npm ci
npm run dev            # http://localhost:3000
npm run lint
npm run types:check
npm run build          # static export to out/; needs internet: badge sizes come from img.shields.io
npm run verify:build   # checks out/: titles, descriptions, canonical URLs, sitemap, links, anchors
npm start              # serves out/ like GitHub Pages (scripts/serve.mjs)
```

## Source layout

```
content/docs/<section>/*.mdx   Pages. Each folder's meta.json sets the sidebar order and icon.
  getting-started/  learn/  concepts/  sdks/  platform/  apps/  architecture/
  security/  administration/  api/  open-source.mdx
app/                Routes: landing page, docs layout, search, OG images, sitemap, robots, llms.txt
components/mdx.tsx  MDX components available in pages (Callout, Cards/Card, Tabs via code blocks, PackageLinks)
lib/icons.tsx       Icon names usable as `icon:` in front matter and in <Card icon="…">
lib/seo.ts          Metadata and structured data
scripts/verify-build.mjs  Post-build SEO and link checks on out/
scripts/serve.mjs         Static preview server for out/ (npm start)
docker/nginx.conf         nginx config for the Docker image
scripts/screenshots.mjs   README screenshots (run by the Screenshots workflow)
docs/images/        README screenshots
```

## Conventions

- **Document only what is built.** Every page describes released behaviour. Mark planned or
  partial features as such ("Roadmap", "not built yet"). When unsure, read the SDK or server
  code before writing, and say what you checked in the pull request.
- **Front matter** needs a unique `title`, a unique `description` (one or two sentences)
  and an `icon` from `lib/icons.tsx`. Add new pages to the folder's `meta.json`.
- **Code samples must run.** Test them against the current SDK release. Node's
  `apikee.create(tenant, options)` is async: always `await` it.
- **Links**: internal links are absolute from the site root (`/concepts/keys`, not `/docs/concepts/keys`) and are checked by
  `verify:build`, anchors included.
- **No real credentials.** Use placeholders such as `<your-api-key>` or `apikee_…`.
- **Security pages.** If a change affects what Apikee protects, update
  `content/docs/security/overview.mdx` in the same pull request.
- **Keep it static.** The site is built with `output: 'export'`: route handlers need
  `dynamic = 'force-static'`, dynamic routes need `generateStaticParams`, and nothing may
  need a server at request time (cookies, headers, middleware, rewrites, server actions).
  Prefix raw asset and fetch URLs with `withBasePath` from `lib/shared.ts`; the site can be
  served below a path, as on GitHub Pages.
- Plain words, short sentences, no marketing language. Diagrams are plain-text code
  blocks (` ```text `) so they render everywhere.

## Rules for AI agents

- Read this file and CONTRIBUTING.md first. Keep pull requests to one topic.
- Run lint, type check, build and `verify:build` before saying a change works. If the
  build can't reach img.shields.io in your environment, say so and let CI build it.
- Don't invent features, numbers, prices or benchmarks. Cite the code or page you checked.
- Commits and pull request titles use Conventional Commits: `docs(sdks): …`, `fix(docs): …`.
- Say in the pull request that it was AI-assisted, and what you verified.

## Contribution process

See [CONTRIBUTING.md](CONTRIBUTING.md). Pull requests target `main`, the only long-lived branch.
