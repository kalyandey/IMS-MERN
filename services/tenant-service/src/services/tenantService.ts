import { TenantRepository } from '../repositories/tenantRepository';
import { TenantStatus } from '../types/tenant';

const repo = new TenantRepository();

export class TenantService {
  async createTenant(name: string, status: TenantStatus) {
    return repo.createTenant(name, status);
  }

  async getTenant(id: string) {
    return repo.getTenant(id);
  }

  async updateTenant(id: string, data: Partial<{ name: string; status: TenantStatus }>) {
    return repo.updateTenant(id, data);
  }

  async listTenants() {
    return repo.listTenants();
  }
}
