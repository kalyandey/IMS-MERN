# IMS Platform Monorepo

## Overview
This repository is a production-grade, multi-tenant IMS platform monorepo. It uses React + Vite + TypeScript for frontend, Node.js + Express + TypeScript for backend, PostgreSQL for database, Prisma for ORM, and pnpm for workspace management.

## Monorepo Structure

- **apps/**: Frontend applications (admin, employee, portal)
- **services/**: Backend microservices (API gateway, auth, tenant, user, etc.)
- **packages/**: Shared code (types, utils, config, eslint, tsconfig, UI components)
- **infra/**: Infrastructure (Docker, scripts, deployment, database)
- **docs/**: Documentation (architecture, tenant model, planning)

## Getting Started
1. Install pnpm: https://pnpm.io/installation
2. Run `pnpm install` to set up dependencies.
3. Use `pnpm run lint`, `pnpm run format`, and `pnpm run typecheck` for code quality.

## Development Workflow
- Each app/service/package is independently developed and deployed.
- Shared code is managed via pnpm workspaces.
- Database and services run locally via Docker Compose.

## Workspace Usage Notes

- Shared packages are located in `packages/` and are used across apps and services.
- Use pnpm workspaces to link shared packages for type safety and code reuse.
- To build shared packages: run `pnpm --filter @ims/shared-types build` (repeat for other packages).
- Use `@ims/shared-types` for common types, `@ims/shared-utils` for helpers, `@ims/shared-config` for constants, `@ims/shared-eslint-config` for lint rules, and `@ims/shared-tsconfig` for TypeScript config.
- Update and extend shared packages as the platform evolves.

## Docker-based Local Development

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop) installed
- [pnpm](https://pnpm.io/installation) installed (for local non-Docker dev)

### Quick Start (Docker)

1. Copy `.env.docker.example` to `.env` and adjust as needed:
   ```sh
   cp .env.docker.example .env
   ```
2. Start all services and database:
   ```sh
   make up
   # or
   docker compose up --build
   ```
3. Access services:
   - API Gateway: http://localhost:3000
   - Auth Service: http://localhost:3001
   - Tenant Service: http://localhost:3002
   - User Service: http://localhost:3003
   - PostgreSQL: localhost:5432 (see .env for credentials)

4. To stop:
   ```sh
   make down
   # or
   docker compose down
   ```

5. To rebuild:
   ```sh
   make rebuild
   # or
   docker compose build --no-cache
   ```

6. To view logs:
   ```sh
   make logs
   # or
   docker compose logs -f --tail=100
   ```

7. To open a shell in a service container:
   ```sh
   make shell-api-gateway
   make shell-auth-service
   make shell-tenant-service
   make shell-user-service
   ```

### Notes
- Source code is mounted for hot reload in dev containers.
- All services use environment variables for configuration.
- PostgreSQL data is persisted in a Docker volume (`pgdata`).
- You can still run services locally with pnpm if you prefer.
- For production, adjust Dockerfiles to use `pnpm build` and run compiled output.

### Troubleshooting
- Ensure ports 3000-3003 and 5432 are free.
- If you change dependencies, rebuild containers.
- For new services, add a Dockerfile and update `docker-compose.yml`.

## See PLAN.md and AGENTS.md for architecture and implementation details.
