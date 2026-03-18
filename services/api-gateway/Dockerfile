# syntax=docker/dockerfile:1
FROM node:20-alpine

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@8.6.12 --activate

# Copy only pnpm files for better cache
COPY ../../pnpm-lock.yaml ../../package.json ./
COPY ../../packages ./packages

# Install dependencies (workspace-aware)
RUN pnpm install --frozen-lockfile

# Copy service source
COPY . .

EXPOSE 3000
CMD ["pnpm", "dev"]
