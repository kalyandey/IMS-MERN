import { describe, it, expect } from 'vitest';
import { UserService } from '../services/userService';

const ctx = { tenantId: 'test-tenant' };

describe('UserService', () => {
  it('should create a user', async () => {
    const service = new UserService();
    const user = await service.createUser(ctx, {
      email: 'test@example.com',
      name: 'Test User',
      roles: ['employee'],
      status: 'active',
    });
    expect(user).toHaveProperty('id');
    expect(user.tenant_id).toBe('test-tenant');
    expect(user.email).toBe('test@example.com');
  });

  it('should list users', async () => {
    const service = new UserService();
    const users = await service.listUsers(ctx);
    expect(Array.isArray(users)).toBe(true);
  });
});
