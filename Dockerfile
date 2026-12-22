# syntax=docker/dockerfile:1
# Apikee documentation site: Next.js standalone server.
#
#   docker build -t apikee-docs .
#   docker run --rm -p 3000:3000 apikee-docs
#
# Stages: deps (npm ci, cached) -> builder (next build + checks) -> runner (non-root, standalone output only).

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

FROM node:${NODE_VERSION}-alpine AS runner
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

WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    HEALTHCHECK_PATH=${NEXT_PUBLIC_BASE_PATH}/

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+process.env.HEALTHCHECK_PATH).then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "server.js"]
