import { z } from 'zod';

export const loginValidator = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  tenantId: z.string(), // Tenant-aware claims required
});
