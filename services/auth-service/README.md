# Auth Service

Express + TypeScript service for authentication and authorization.

## Features
- Health endpoint: `/api/v1/health`
- Login endpoint scaffold: `/api/v1/login`
- Refresh token endpoint scaffold: `/api/v1/refresh`
- JWT utility structure
- Role/permission middleware foundation
- Zod validation for input
- Prisma schema for foundational auth tables
- Migration scaffold
- OpenAPI starter
- Unit test scaffolding

## Assumptions
- Tenant-aware claims are required in JWTs and input validation.
- No business logic implemented yet.
- Service is ready for extension and integration.

## Usage
- `pnpm run dev` — Start development server
- `pnpm run test` — Run tests
- `pnpm run lint` — Lint code
- `pnpm run typecheck` — TypeScript check

## Extend
- Implement authentication, token issuance, and role/permission checks.
- Integrate with downstream services as needed.
