# Migration Workflow

1. Update Prisma schema in the owning service's `prisma/schema.prisma`.
2. Run `prisma migrate dev` to generate and apply migrations.
3. Review migration files for safety and reversibility.
4. Run `prisma generate` to update client.
5. Validate with tests and typechecks.
6. Never hand-edit production schema outside migrations.
7. Seed scripts are separate unless bootstrap data is required.
