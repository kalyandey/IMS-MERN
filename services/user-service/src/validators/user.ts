import { z } from 'zod';
import { UserRole } from '../types/user';

export const createUserValidator = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  roles: z.array(z.nativeEnum(UserRole)).min(1),
  status: z.string().default('active'),
});

export const updateUserValidator = z.object({
  name: z.string().min(2).optional(),
  roles: z.array(z.nativeEnum(UserRole)).optional(),
  status: z.string().optional(),
});
