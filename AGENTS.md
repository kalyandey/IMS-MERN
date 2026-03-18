# IMS Platform — Codex Operating Guide

## 1) Product context
This repository contains the internal IMS platform for our organization.

The platform is:
- multi-tenant
- microservices-oriented
- TypeScript-first
- React frontend
- Node.js backend
- PostgreSQL-backed
- intended for production-grade maintainability

Primary goals:
- strong tenant isolation
- clean service boundaries
- reliable migrations and schema governance
- scalable repo structure
- predictable validation, testing, and documentation

---

## 2) Architecture goals
Build and maintain this repository as a monorepo with separation across:

- apps/
  - web-admin
  - web-employee
  - web-portal (future)

- services/
  - api-gateway
  - auth-service
  - tenant-service
  - user-service
  - project-service
  - task-service
  - timesheet-service
  - attendance-service
  - notification-service
  - reporting-service

- packages/
  - shared-types
  - shared-utils
  - shared-config
  - shared-eslint-config
  - shared-tsconfig
  - ui-components (optional)

- infra/
  - docker
  - scripts
  - deployment
  - db

- docs/

Assume each service is independently deployable.
Assume each service owns its own domain logic and persistence boundary.
Do not create hidden coupling between services.

---

## 3) Core stack rules
### 3.1 Technology
- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL
- Validation: zod
- ORM: Prisma by default unless repo already standardizes on Drizzle
- Migrations: ORM-managed SQL migrations
- Testing: Vitest unless existing repo uses Jest
- API documentation: OpenAPI
- Workspace: pnpm

### 3.2 Service structure
Each service should prefer this structure:

- src/config
- src/routes
- src/controllers
- src/services
- src/repositories
- src/db
- src/validators
- src/middlewares
- src/lib
- src/types
- src/tests

Keep controllers thin.
Put business logic in services.
Put SQL/ORM access in repositories.
Do not place business logic in route handlers.

### 3.3 Shared code
Shared code may live only in `/packages`.
Do not duplicate types, helpers, or config across services.
If a utility or type is reused across services, move it into a shared package.

### 3.4 Inter-service rules
- No direct database access across services
- No importing another service’s internal source files
- Inter-service communication must happen via HTTP APIs, events, or explicitly shared contracts
- Every public API must have validation and OpenAPI coverage

---

## 4) Multi-tenant rules
Tenant isolation is mandatory.

### 4.1 Tenant model
Default tenant model:
- shared PostgreSQL database
- shared tables
- every tenant-owned row includes `tenant_id`

Do not use per-tenant databases or per-tenant schemas unless a task explicitly requires it.

### 4.2 Tenant enforcement
Every tenant-scoped request must resolve tenant context explicitly.
Allowed tenant resolution mechanisms:
- subdomain
- x-tenant-id header validated by the gateway
- JWT claims
- gateway-resolved request context

Never rely on an unvalidated client-provided tenant identifier.

### 4.3 Required columns
Every tenant-scoped table should generally include:
- id
- tenant_id
- status (where applicable)
- created_at
- updated_at
- created_by (when relevant)
- updated_by (when relevant)

Only explicitly global tables may omit `tenant_id`.

### 4.4 Query safety
Every repository query for tenant-scoped data must filter by `tenant_id`.
Never write repository methods that read or mutate tenant-owned rows without tenant filtering.
Prefer repository APIs that require tenant context in the function signature.

### 4.5 Database safety
For sensitive tenant-scoped tables, prefer defense-in-depth:
- app-level tenant filtering
- PostgreSQL RLS where justified
- least-privilege database roles

If RLS is introduced:
- document the policy design
- document any bypass roles
- avoid accidental admin bypass patterns

### 4.6 Authorization
Authorization decisions must consider:
- tenant
- role
- permission
- scope/resource ownership where relevant

---

## 5) PostgreSQL and schema rules
### 5.1 Schema design
- Use normalized relational design unless there is a strong reason not to
- Use foreign keys for relational integrity
- Use explicit enums carefully; prefer stable lookup/reference tables when flexibility is needed
- Use composite unique constraints where appropriate, e.g. `(tenant_id, code)`
- Avoid wide generic tables for unrelated concerns

### 5.2 Indexing
Create indexes intentionally.
Common patterns to consider:
- `(tenant_id)`
- `(tenant_id, status)`
- `(tenant_id, created_at)`
- `(tenant_id, user_id)`
- unique `(tenant_id, slug)` or `(tenant_id, email)` depending on domain rules

### 5.3 Migrations
- All schema changes must go through migrations
- Do not hand-edit production schema outside migrations
- Generate reversible and reviewable migrations where possible
- Seed scripts should be separate from migrations unless the task explicitly needs bootstrap data

### 5.4 Transactions
Use transactions for multi-step writes that must stay consistent.
Keep transaction scopes focused and short.

---

## 6) Security and reliability rules
- Validate all external input with zod
- Centralize error handling
- Never log secrets, tokens, or raw credentials
- Use typed environment parsing and fail fast on invalid env
- Keep least-privilege database access in mind
- Do not use superuser-like database connections for app runtime
- Document any privileged background jobs separately

---

## 7) API and contract rules
Every service should:
- expose a health endpoint
- use versioned routes where practical
- return consistent API shapes if the repo standard defines them
- maintain OpenAPI definitions
- distinguish validation, auth, permission, and domain errors clearly

Whenever an API changes:
- update OpenAPI
- update the service README
- update example env/config if needed

---

## 8) Frontend rules
For React apps:
- use TypeScript
- separate feature code, shared components, and API client code
- centralize auth/session/tenant handling
- do not hardcode backend URLs
- use typed DTOs/contracts where practical
- build tenant-aware admin workflows from the start

---

## 9) Documentation rules
For any non-trivial task, create or update `PLAN.md` before major code changes.

`PLAN.md` should include:
- objective
- scope
- assumptions
- impacted apps/services/packages
- schema/migration implications
- validation plan
- risks and follow-up work

Also update:
- root README when developer workflow changes
- service README when a service changes materially
- docs/architecture.md when architecture changes
- docs/tenant-model.md when tenant handling changes

---

## 10) Testing and validation rules
For meaningful changes, run relevant checks for touched areas:
- typecheck
- lint
- tests
- migration validation if schema changed

At minimum:
- add or update unit tests for service logic
- add integration coverage for critical API flows when practical
- do not claim completion without stating what was validated

If validation cannot be run, say so explicitly.

---

## 11) Output expectations for Codex
For any non-trivial task:
1. Read AGENTS.md first
2. Summarize the approach
3. Create or update PLAN.md if needed
4. Make minimal, production-style changes
5. Keep diffs scoped
6. List changed files
7. State assumptions explicitly
8. Report validation performed
9. Mention remaining risks or follow-ups

Do not make unrelated changes.
Do not introduce new dependencies without justification.
Do not expand scope silently.

---

## 12) Preferred implementation order
When scaffolding from scratch, use this order:

1. workspace + repo tooling
2. shared config packages
3. database conventions and migration tooling
4. api-gateway
5. auth-service
6. tenant-service
7. user-service
8. frontend shells
9. project/task modules
10. attendance/timesheet modules
11. notification/reporting modules
12. deployment hardening

---

## 13) Naming conventions
- kebab-case for folders/packages
- PascalCase for React components
- camelCase for functions and variables
- SCREAMING_SNAKE_CASE for env vars/constants where appropriate

Preferred package names:
- @ims/shared-types
- @ims/shared-utils
- @ims/shared-config

---

## 14) When uncertain
If requirements are ambiguous:
- choose the safest maintainable option
- document the assumption
- avoid overengineering
- prefer extensible foundations
- break large work into phases