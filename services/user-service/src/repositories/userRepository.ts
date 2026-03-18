import { PrismaClient } from '@prisma/client';
import { TenantContext } from '@ims/shared-types/src/tenant';
import { UserRole } from '../types/user';

const prisma = new PrismaClient();

export class UserRepository {
  async createUser(ctx: TenantContext, data: { email: string; name: string; roles: UserRole[]; status: string }) {
    return prisma.user.create({
      data: { tenant_id: ctx.tenantId, ...data },
    });
  }

  async getUser(ctx: TenantContext, id: string) {
    return prisma.user.findUnique({ where: { id, tenant_id: ctx.tenantId } });
  }

  async updateUser(ctx: TenantContext, id: string, data: Partial<{ name: string; roles: UserRole[]; status: string }>) {
    return prisma.user.update({ where: { id, tenant_id: ctx.tenantId }, data });
  }

  async deleteUser(ctx: TenantContext, id: string) {
    return prisma.user.delete({ where: { id, tenant_id: ctx.tenantId } });
  }

  async listUsers(ctx: TenantContext) {
    return prisma.user.findMany({ where: { tenant_id: ctx.tenantId } });
  }
}
