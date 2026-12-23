# syntax=docker/dockerfile:1
# Apikee documentation site: the static export (out/) served by unprivileged nginx.
# It is the same set of files that GitHub Pages serves.
#
#   docker build -t apikee-docs .
#   docker run --rm -p 3000:3000 apikee-docs
#
# Stages: deps (npm ci, cached) -> builder (next build + checks) -> runner (nginx, non-root, static files only).

ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Dependencies only change when the lockfile does, so this layer is reused across content edits.
FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm,sharing=locked \
    npm ci --no-audit --no-fund

FROM base AS builder
# Public URL of the site. Baked into canonical URLs, the sitemap and metadata at build time.
ARG NEXT_PUBLIC_SITE_ORIGIN=https://docs.apikee.dev
# URL prefix when the site is served below the domain root, e.g. /help. Empty for the root.
ARG NEXT_PUBLIC_BASE_PATH=
ENV NEXT_PUBLIC_SITE_ORIGIN=${NEXT_PUBLIC_SITE_ORIGIN}
ENV NEXT_PUBLIC_BASE_PATH=${NEXT_PUBLIC_BASE_PATH}
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# The Next.js build cache survives between builds on the same builder.
RUN --mount=type=cache,target=/app/.next/cache \
    npm run build && npm run verify:build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runner
ARG BUILD_VERSION=dev
ARG BUILD_DATE=unknown
ARG VCS_REF=unknown
ARG NEXT_PUBLIC_BASE_PATH=
LABEL org.opencontainers.image.title="Apikee documentation" \
      org.opencontainers.image.description="Documentation site for the Apikee API key platform" \
      org.opencontainers.image.version="${BUILD_VERSION}" \
      org.opencontainers.image.created="${BUILD_DATE}" \
      org.opencontainers.image.revision="${VCS_REF}" \
      org.opencontainers.image.source="https://github.com/apikee-dev/docs" \
      org.opencontainers.image.url="https://apikee.com/docs" \
      org.opencontainers.image.licenses="MIT"

ENV HEALTHCHECK_PATH=${NEXT_PUBLIC_BASE_PATH}/
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
# Pages are placed under the base path so URLs match the build. 404.html also goes to the
# root, where nginx's error_page looks for it.
COPY --from=builder /app/out /usr/share/nginx/html${NEXT_PUBLIC_BASE_PATH}
COPY --from=builder /app/out/404.html /usr/share/nginx/html/404.html

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q --spider "http://127.0.0.1:3000${HEALTHCHECK_PATH}" || exit 1
