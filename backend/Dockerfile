FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
# Reconcile optional platform-specific peers (Linux) before installing the image.
RUN npm install --no-audit --no-fund

COPY . .
RUN DATABASE_URL="postgresql://nexus:nexus_password@postgres:5432/codenexus?schema=public" npx prisma generate \
    && npm run build

RUN chown -R node:node /app/src /app/dist

ENV NODE_ENV=production
EXPOSE 3000
USER node

CMD ["npm", "run", "start:prod"]
