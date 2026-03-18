# Tenant Model & RLS Guidance

## Tenant_id Strategy
- All tenant-owned tables must include a `tenant_id` column.
- Only global tables may omit `tenant_id`.
- All repository queries must filter by `tenant_id`.
- Prefer APIs that require tenant context in function signatures.

## PostgreSQL RLS (Row-Level Security)
- Use RLS for sensitive tables where defense-in-depth is needed.
- RLS policies should enforce tenant isolation at the DB level.
- Document policy design and any bypass roles.
- Avoid accidental admin bypass patterns.
- RLS is not required for all tables; use app-level filtering as baseline.

## Example RLS Policy
```
CREATE POLICY tenant_isolation ON my_table
  USING (tenant_id = current_setting('app.tenant_id'));
```

## When to Use RLS
- Highly sensitive data (e.g., user credentials, financial records)
- Regulatory requirements for data isolation
- Defense-in-depth for critical tables

## References
- See infra/db/CONVENTIONS.md for schema conventions
- See infra/db/MIGRATION.md for migration workflow

## Tenant-safe Repository Pattern

### Shared Types
- Use `TenantContext` from `@ims/shared-types/src/tenant` for all repository methods.

### Repository Helper Pattern
- Implement repository methods that require `tenant_id` in every query.
- Example: `findManyByTenant(ctx, where)` ensures tenant filtering.
- Never expose queries that omit tenant context for tenant-owned tables.

### Safe Query Composition
- Always compose queries with `{ tenant_id: ctx.tenantId, ...where }`.
- Prefer function signatures that require `TenantContext`.

### Composite Unique Constraints & Indexes
- Use composite unique constraints: `(tenant_id, code)`, `(tenant_id, email)`.
- Common indexes: `(tenant_id)`, `(tenant_id, status)`, `(tenant_id, created_at)`.
- Document schema and migration implications in infra/db/CONVENTIONS.md.

### Developer Safety
- Avoid over-abstraction; keep repository APIs clear and explicit.
- Review queries for accidental tenant leakage.
- Use tests to validate tenant isolation.

### Example
```
const repo = new TenantSafeRepository(prisma, 'project');
repo.findManyByTenant({ tenantId: 'abc' }, { status: 'active' });
```
