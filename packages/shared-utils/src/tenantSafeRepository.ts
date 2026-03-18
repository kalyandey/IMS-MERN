import { PrismaClient } from '@prisma/client';
import { TenantContext } from '@ims/shared-types/src/tenant';

export class TenantSafeRepository<T> {
  protected prisma: PrismaClient;
  protected table: string;

  constructor(prisma: PrismaClient, table: string) {
    this.prisma = prisma;
    this.table = table;
  }

  async findManyByTenant(ctx: TenantContext, where: object = {}) {
    return this.prisma[this.table].findMany({
      where: { tenant_id: ctx.tenantId, ...where },
    });
  }

  async findUniqueByTenant(ctx: TenantContext, where: object) {
    return this.prisma[this.table].findUnique({
      where: { tenant_id: ctx.tenantId, ...where },
    });
  }

  async createForTenant(ctx: TenantContext, data: object) {
    return this.prisma[this.table].create({
      data: { tenant_id: ctx.tenantId, ...data },
    });
  }

  async updateForTenant(ctx: TenantContext, where: object, data: object) {
    return this.prisma[this.table].update({
      where: { tenant_id: ctx.tenantId, ...where },
      data,
    });
  }

  async deleteForTenant(ctx: TenantContext, where: object) {
    return this.prisma[this.table].delete({
      where: { tenant_id: ctx.tenantId, ...where },
    });
  }
}

// Example usage:
// const repo = new TenantSafeRepository(prisma, 'project');
// repo.findManyByTenant({ tenantId: 'abc' }, { status: 'active' });
