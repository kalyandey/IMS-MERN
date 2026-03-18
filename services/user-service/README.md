# User Service

Express + TypeScript service for tenant-scoped user management.

## Features
- Tenant-scoped user table design
- Prisma schema and migration scaffold
- CRUD endpoint scaffold
- Role assignment structure
- Zod validation
- Service/repository/controller separation
- OpenAPI starter
- Tests for service logic

## Assumptions
- All repository methods require tenant context and enforce tenant_id filtering.
- No business logic implemented yet; endpoints are scaffolds.
- Service is ready for integration and extension.

## Usage
- `pnpm run dev` — Start development server
- `pnpm run test` — Run tests
- `pnpm run lint` — Lint code
- `pnpm run typecheck` — TypeScript check

## Extend
- Add user authentication, role/permission checks, and downstream integrations as needed.
