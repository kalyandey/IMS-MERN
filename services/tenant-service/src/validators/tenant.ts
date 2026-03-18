import { z } from 'zod';
import { TenantStatus } from '../types/tenant';

export const createTenantValidator = z.object({
  name: z.string().min(2),
  status: z.nativeEnum(TenantStatus).default(TenantStatus.ACTIVE),
});

export const updateTenantValidator = z.object({
  name: z.string().min(2).optional(),
  status: z.nativeEnum(TenantStatus).optional(),
});
