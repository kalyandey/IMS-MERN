import { Router } from 'express';

export const refreshRouter = Router();
refreshRouter.post('/', (req, res) => {
  // Placeholder: Validate refresh token, issue new JWT
  res.status(200).json({ token: 'jwt-token-placeholder' });
});
