import { Router } from 'express';
import { loginValidator } from '../validators/login';

export const loginRouter = Router();
loginRouter.post('/', (req, res) => {
  // Validate input
  const result = loginValidator.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.errors });
  }
  // Placeholder: Authenticate user, issue JWT with tenant-aware claims
  res.status(200).json({ token: 'jwt-token-placeholder' });
});
