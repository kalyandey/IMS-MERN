# Database Conventions

- All tenant-owned tables must include `tenant_id`.
- Required columns: `id`, `tenant_id`, `status`, `created_at`, `updated_at`, `created_by`, `updated_by` (where relevant).
- Use normalized relational design and foreign keys.
- Composite unique constraints: e.g., `(tenant_id, code)`.
- Indexing: `(tenant_id)`, `(tenant_id, status)`, `(tenant_id, created_at)`, etc.
- Use explicit enums for stable values; lookup tables for flexibility.
- All schema changes must go through migrations.
- No direct DB access across services; each service owns its schema.
- Sensitive tables may use PostgreSQL RLS (see docs/tenant-model.md).
