# syntax=docker/dockerfile:1.7
# A recent corepack is installed (images from Node 25 on ship without it), then it runs the pnpm version pinned in
# package.json.
ARG NODE_IMAGE=node:26.14.0-alpine

FROM ${NODE_IMAGE} AS deps
WORKDIR /home
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    NEXT_TELEMETRY_DISABLED=1
RUN npm install -g corepack@0.36.0 && corepack enable pnpm
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY workspaces/client/package.json ./workspaces/client/
COPY workspaces/server/package.json ./workspaces/server/
COPY workspaces/shared/package.json ./workspaces/shared/
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @memory-cards/client...

FROM deps AS build
# Error tracking of the browser bundle: Next.js inlines these at build time. Empty (the default), the SDK is a no-op.
ARG NEXT_PUBLIC_SENTRY_DSN=""
ARG NEXT_PUBLIC_SENTRY_RELEASE=""
COPY workspaces/shared ./workspaces/shared
COPY workspaces/client ./workspaces/client
# Next.js inlines the NEXT_PUBLIC_* values of workspaces/client/.env and .env.local here.
RUN pnpm --filter @memory-cards/client build

FROM ${NODE_IMAGE} AS runner
WORKDIR /home
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /home/package.json ./package.json
COPY --from=build --chown=node:node /home/node_modules ./node_modules
COPY --from=build --chown=node:node /home/workspaces/shared ./workspaces/shared
COPY --from=build --chown=node:node /home/workspaces/client ./workspaces/client
WORKDIR /home/workspaces/client
USER node
EXPOSE 3000
CMD ["node_modules/.bin/next", "start"]
