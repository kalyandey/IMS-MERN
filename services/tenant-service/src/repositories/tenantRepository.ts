import { PrismaClient } from '@prisma/client';
import { TenantStatus } from '../types/tenant';

const prisma = new PrismaClient();

export class TenantRepository {
  async createTenant(name: string, status: TenantStatus) {
    return prisma.tenant.create({
      data: { name, status },
    });
  }

  async getTenant(id: string) {
    return prisma.tenant.findUnique({ where: { id } });
  }

  async updateTenant(id: string, data: Partial<{ name: string; status: TenantStatus }>) {
    return prisma.tenant.update({ where: { id }, data });
  }

  async listTenants() {
    return prisma.tenant.findMany();
  }
}
