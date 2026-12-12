# Production image — multi-stage. (Dockerfile.dev is for `docker compose watch`.)
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:26-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Both are resolved at build time: rewrites() in next.config.ts and NEXT_PUBLIC_* in client code.
# Empty NEXT_PUBLIC_API_URL = the browser calls same-origin /api/*, which Next proxies to API_PROXY_TARGET.
ARG API_PROXY_TARGET=http://backend:3000
ARG NEXT_PUBLIC_API_URL=
ENV API_PROXY_TARGET=$API_PROXY_TARGET NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:26-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/package.json /app/next.config.ts ./
USER node
EXPOSE 3001
CMD ["npx", "next", "start", "-H", "0.0.0.0", "-p", "3001"]
