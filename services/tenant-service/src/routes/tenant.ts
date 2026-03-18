import { Router } from 'express';
import { TenantService } from '../services/tenantService';
import { createTenantValidator, updateTenantValidator } from '../validators/tenant';

const router = Router();
const service = new TenantService();

router.get('/', async (req, res) => {
  const tenants = await service.listTenants();
  res.json(tenants);
});

router.post('/', async (req, res) => {
  const result = createTenantValidator.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  const { name, status } = result.data;
  const tenant = await service.createTenant(name, status);
  res.status(201).json(tenant);
});

router.get('/:id', async (req, res) => {
  const tenant = await service.getTenant(req.params.id);
  if (!tenant) return res.status(404).json({ error: 'Tenant not found' });
  res.json(tenant);
});

router.patch('/:id', async (req, res) => {
  const result = updateTenantValidator.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  const tenant = await service.updateTenant(req.params.id, result.data);
  res.json(tenant);
});

export default router;
