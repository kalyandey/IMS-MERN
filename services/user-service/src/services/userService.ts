import { UserRepository } from '../repositories/userRepository';
import { TenantContext } from '@ims/shared-types/src/tenant';

const repo = new UserRepository();

export class UserService {
  async createUser(ctx: TenantContext, data: { email: string; name: string; roles: string[]; status: string }) {
    return repo.createUser(ctx, data);
  }

  async getUser(ctx: TenantContext, id: string) {
    return repo.getUser(ctx, id);
  }

  async updateUser(ctx: TenantContext, id: string, data: Partial<{ name: string; roles: string[]; status: string }>) {
    return repo.updateUser(ctx, id, data);
  }

  async deleteUser(ctx: TenantContext, id: string) {
    return repo.deleteUser(ctx, id);
  }

  async listUsers(ctx: TenantContext) {
    return repo.listUsers(ctx);
  }
}
