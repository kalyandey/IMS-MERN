import { describe, it, expect } from 'vitest';
import { TenantService } from '../services/tenantService';

describe('TenantService', () => {
  it('should create a tenant', async () => {
    const service = new TenantService();
    const tenant = await service.createTenant('TestTenant', 'active');
    expect(tenant).toHaveProperty('id');
    expect(tenant.name).toBe('TestTenant');
    expect(tenant.status).toBe('active');
  });

  it('should list tenants', async () => {
    const service = new TenantService();
    const tenants = await service.listTenants();
    expect(Array.isArray(tenants)).toBe(true);
  });
});
