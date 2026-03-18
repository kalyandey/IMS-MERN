import { Request, Response } from 'express';
import { UserService } from '../services/userService';
import { createUserValidator, updateUserValidator } from '../validators/user';

const service = new UserService();

export class UserController {
  async list(req: Request, res: Response) {
    const ctx = { tenantId: req['tenantId'] };
    const users = await service.listUsers(ctx);
    res.json(users);
  }

  async create(req: Request, res: Response) {
    const ctx = { tenantId: req['tenantId'] };
    const result = createUserValidator.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.errors });
    }
    const user = await service.createUser(ctx, result.data);
    res.status(201).json(user);
  }

  async get(req: Request, res: Response) {
    const ctx = { tenantId: req['tenantId'] };
    const user = await service.getUser(ctx, req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  }

  async update(req: Request, res: Response) {
    const ctx = { tenantId: req['tenantId'] };
    const result = updateUserValidator.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.errors });
    }
    const user = await service.updateUser(ctx, req.params.id, result.data);
    res.json(user);
  }

  async delete(req: Request, res: Response) {
    const ctx = { tenantId: req['tenantId'] };
    await service.deleteUser(ctx, req.params.id);
    res.status(204).send();
  }
}
