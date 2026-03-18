# Tenant Service

Express + TypeScript service for tenant management.

## Features
- Create/read/update/status endpoints
- Prisma schema for tenants
- Migration scaffold
- Zod validators
- Service/repository layering
- Health endpoint
- OpenAPI spec
- Tests for service logic
- Tenant status enum and safe defaults

## Design
- Only global tenant records may omit tenant scoping.
- Compatible with gateway and auth-service.

## Usage
- `pnpm run dev` — Start development server
- `pnpm run test` — Run tests
- `pnpm run lint` — Lint code
- `pnpm run typecheck` — TypeScript check

## Extend
- Add tenant context resolution and integration as needed.
