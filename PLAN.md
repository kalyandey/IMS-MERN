# PLAN.md — IMS Platform Monorepo

## Objective
Design a scalable, production-grade multi-tenant IMS platform monorepo using React + Vite + TypeScript (frontend), Node.js + Express + TypeScript (backend), PostgreSQL (database), Prisma (ORM), and pnpm (workspace management).

---

## 1. Monorepo Layout

```
/ims-mern/
├── apps/
│   ├── web-admin/
│   ├── web-employee/
│   └── web-portal/ (future)
├── services/
│   ├── api-gateway/
│   ├── auth-service/
│   ├── tenant-service/
│   ├── user-service/
│   ├── project-service/
│   ├── task-service/
│   ├── timesheet-service/
│   ├── attendance-service/
│   ├── notification-service/
│   └── reporting-service/
├── packages/
│   ├── shared-types/
│   ├── shared-utils/
│   ├── shared-config/
│   ├── shared-eslint-config/
│   ├── shared-tsconfig/
│   └── ui-components/ (optional)
├── infra/
│   ├── docker/
│   ├── scripts/
│   ├── deployment/
│   └── db/
├── docs/
│   ├── architecture.md
│   ├── tenant-model.md
│   └── ...
└── PLAN.md
```

---

## 2. Service Boundaries
- Each service is independently deployable and owns its domain logic and persistence.
- No direct database access across services; communication via HTTP APIs or events.
- Shared code lives only in `/packages`.
- Gateway handles routing, tenant resolution, and API aggregation.

---

## 3. Tenant Isolation Strategy
- Shared PostgreSQL database and tables.
- Every tenant-owned row includes `tenant_id`.
- Tenant context resolved via subdomain, x-tenant-id header (validated), JWT claims, or gateway context.
- All repository queries for tenant-scoped data must filter by `tenant_id`.
- Sensitive tables may use PostgreSQL RLS and least-privilege roles.

---

## 4. PostgreSQL Schema Strategy
- Normalized relational design with foreign keys.
- Composite unique constraints (e.g., `(tenant_id, code)`).
- Explicit enums for stable values; lookup tables for flexibility.
- Required columns: `id`, `tenant_id`, `status`, `created_at`, `updated_at`, `created_by`, `updated_by`.
- Intentional indexing: `(tenant_id)`, `(tenant_id, status)`, etc.

---

## 5. Migration Strategy
- All schema changes managed via Prisma migrations.
- No hand-editing production schema.
- Migrations are reversible and reviewable.
- Seed scripts separated from migrations unless bootstrap data is required.
- Transactional writes for multi-step operations.

---

## 6. Auth and Authorization Approach
- Auth-service manages authentication (JWT-based).
- Authorization considers tenant, role, permission, and resource ownership.
- Gateway validates tokens and tenant context.
- Centralized error handling and input validation (zod).

---

## 7. Local Development Workflow
- Use pnpm for workspace management and dependency installation.
- Each service/app runs independently (dev scripts).
- Shared types/utils/packages linked via pnpm.
- Database runs locally via Docker Compose.
- Prisma manages schema and migrations.
- Typecheck, lint, and test scripts per service.
- OpenAPI docs generated for APIs.

---

## 8. Implementation Phases
1. **Workspace & Tooling Setup**: pnpm, shared config, lint, tsconfig, Docker Compose.
2. **Shared Packages**: types, utils, config.
3. **Database & Migration Tooling**: PostgreSQL, Prisma, migration scripts.
4. **API Gateway**: routing, tenant resolution, health endpoint.
5. **Auth Service**: JWT, login, registration, token validation.
6. **Tenant Service**: tenant CRUD, context resolution.
7. **User Service**: user CRUD, role/permission management.
8. **Frontend Shells**: React + Vite apps, session/tenant handling.
9. **Project/Task Modules**: domain services, repositories, validators.
10. **Attendance/Timesheet Modules**: domain services.
11. **Notification/Reporting Modules**: domain services.
12. **Deployment Hardening**: CI/CD, Docker, environment config.

---

## 9. Risks and Tradeoffs
- **Tenant Isolation**: Shared DB increases risk of accidental data leakage; mitigated by strict tenant filtering and RLS.
- **Service Coupling**: HTTP APIs and shared packages reduce hidden coupling, but require careful contract management.
- **Migration Safety**: Prisma migrations must be reviewed; risk of schema drift if bypassed.
- **Authorization Complexity**: Multi-tenant, multi-role logic can be error-prone; requires robust validation and testing.
- **Monorepo Scale**: Large repo may increase build/test times; mitigated by pnpm and service isolation.
- **Extensibility**: Initial design must allow for future modules (e.g., web-portal, new services).

---

## Assumptions
- All services use TypeScript and Prisma.
- PostgreSQL is shared across tenants.
- pnpm is the workspace manager.
- No per-tenant schemas unless explicitly required.
- All APIs are versioned and documented.

---

## Follow-up
- Update docs/architecture.md and docs/tenant-model.md as implementation progresses.
- Validate with typecheck, lint, tests, and migration checks for each phase.
- Review and update PLAN.md for major changes.
