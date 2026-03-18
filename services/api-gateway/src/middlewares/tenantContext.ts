import { Request, Response, NextFunction } from 'express';

export function tenantContext(req: Request, res: Response, next: NextFunction) {
  // Placeholder: resolve tenant context from header, subdomain, or JWT
  req['tenantId'] = undefined;
  next();
}
