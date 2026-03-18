# Prisma Location Strategy

- Each service that owns a database has its own `prisma/` folder (e.g., `services/auth-service/prisma`).
- Prisma schema and migrations are managed per service.
- Shared types and conventions are documented in `infra/db/CONVENTIONS.md` and `packages/shared-types`.
- No cross-service schema coupling; each service manages its own domain.
- Use `prisma generate` and `prisma migrate` within each service.
