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

## See PLAN.md and AGENTS.md for architecture and implementation details.
