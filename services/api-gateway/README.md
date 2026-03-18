# API Gateway

Express + TypeScript service for routing, health checks, tenant context resolution, and central error handling.

## Features
- Health endpoint: `/api/v1/health`
- Versioned route structure
- Central error handling
- Request logging (morgan)
- Tenant context and auth middleware placeholders
- OpenAPI starter (openapi.yaml)
- Test, lint, and typecheck scripts

## Usage
- `pnpm run dev` — Start development server
- `pnpm run test` — Run tests
- `pnpm run lint` — Lint code
- `pnpm run typecheck` — TypeScript check

## Extend
- Implement tenant context and auth logic in middlewares
- Add downstream service integrations as needed
