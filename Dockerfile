# Frontend TaskD (Next.js) : image de production
# Construite et lancée par le docker-compose.yml à la racine de Backend-TaskD.

# ---------- 1. Dépendances ----------
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------- 2. Build ----------
FROM node:24-slim AS build
WORKDIR /app
# Adresses des services VUES DEPUIS le conteneur du front.
# Next les grave dans le build (rewrites /api/identity et /api/offer) : elles doivent être connues ici.
ARG IDENTITY_URL=http://identity-service:3000
ARG OFFER_URL=http://offer-service:3002
ENV IDENTITY_URL=$IDENTITY_URL \
    OFFER_URL=$OFFER_URL \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build && npm prune --omit=dev

# ---------- 3. Exécution ----------
FROM node:24-slim AS run
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/next.config.ts ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next ./.next
USER node
EXPOSE 3001
CMD ["npm", "start"]
