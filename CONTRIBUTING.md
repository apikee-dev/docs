# Contributing to the Apikee documentation

Thanks for helping improve the docs. This repository holds the site at
[apikee.com/docs](https://apikee.com/docs).

## Set up

Prerequisites: Node.js 24 and npm.

```sh
git clone https://github.com/apikee-dev/docs && cd docs
cp .env.example .env
npm ci
npm run dev
```

Pages live in `content/docs/` as MDX. Each folder has a `meta.json` that sets the sidebar order.

## Branches and commits

- `main` is the only long-lived branch. Every merge into it deploys the site to GitHub Pages
  and publishes the Docker image.
- Branch from `main` with a prefix: `docs/…`, `fix/…`, `feat/…`, `chore/…`, `ci/…`.
- Open pull requests against `main`.
- Write commit messages and pull request titles as
  [Conventional Commits](https://www.conventionalcommits.org/): `docs(sdks): document key rings`.

## Before you open a pull request

Run the same checks as CI:

```sh
npm run lint
npm run types:check
npm run build
npm run verify:build
```

To see the production build as it will be served, run `npm start` (it serves `out/` on
http://localhost:3000).

`verify:build` checks every page for a unique title and description, canonical URLs, sitemap
coverage, social images and broken internal links.

## Writing rules

- **Document only what is built.** Every page describes behaviour that exists in released code.
  Mark planned or partial features as such, and link the code or issue.
- **No real credentials.** Examples use placeholders such as `<your-api-key>` or obviously
  synthetic values.
- **Security pages.** If a change affects what Apikee protects, update
  `content/docs/security/overview.mdx` in the same pull request.
- Keep commands copy-pasteable and tested. Prefer plain words over marketing language.

## AI-assisted contributions

AI coding assistants are welcome. [`AGENTS.md`](AGENTS.md) holds the build and test commands,
the source layout and the rules agents must follow (Claude Code reads it through `CLAUDE.md`;
Codex, Copilot, Cursor and other agents read `AGENTS.md` directly).

If an assistant helped with your pull request:

- You are the author: read and understand every line before you open the pull request.
- Run the checks yourself and say in the description what you verified.
- Mention the assistant in the description, for example "AI-assisted (Claude Code)".
- Don't paste real secrets, customer data or private code into an assistant.

## Security

Report vulnerabilities privately, as described in the
[security policy](https://github.com/apikee-dev/.github/blob/main/SECURITY.md). Do not open a
public issue.

## Code of conduct

This project follows the
[Apikee code of conduct](https://github.com/apikee-dev/.github/blob/main/CODE_OF_CONDUCT.md).
