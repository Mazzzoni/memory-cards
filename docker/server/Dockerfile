# syntax=docker/dockerfile:1.7
# Node images from 25 on ship without corepack: install it, then it runs the pnpm version pinned in package.json.
ARG NODE_IMAGE=node:26.14.0-alpine

FROM ${NODE_IMAGE} AS deps
WORKDIR /home
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN npm install -g corepack@0.36.0 && corepack enable pnpm
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY workspaces/client/package.json ./workspaces/client/
COPY workspaces/server/package.json ./workspaces/server/
COPY workspaces/shared/package.json ./workspaces/shared/
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @memory-cards/server...

FROM deps AS build
COPY workspaces/shared ./workspaces/shared
COPY workspaces/server ./workspaces/server
RUN pnpm --filter @memory-cards/server build

FROM ${NODE_IMAGE} AS runner
WORKDIR /home
ENV NODE_ENV=production
COPY --from=build --chown=node:node /home/package.json ./package.json
COPY --from=build --chown=node:node /home/node_modules ./node_modules
COPY --from=build --chown=node:node /home/workspaces/shared ./workspaces/shared
COPY --from=build --chown=node:node /home/workspaces/server ./workspaces/server
# The server reads .env.local and .env from its own folder.
WORKDIR /home/workspaces/server
USER node
EXPOSE 3000
CMD ["node", "dist/server/src/main"]
