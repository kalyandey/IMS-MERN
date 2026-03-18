# syntax=docker/dockerfile:1
FROM node:20-alpine

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@8.6.12 --activate
COPY ../../pnpm-lock.yaml ../../package.json ./
COPY ../../packages ./packages
RUN pnpm install --frozen-lockfile
COPY . .
EXPOSE 3002
CMD ["pnpm", "dev"]
