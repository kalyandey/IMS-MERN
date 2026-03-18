import { Request, Response, NextFunction } from 'express';

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  // Placeholder: validate JWT or session
  req['userId'] = undefined;
  next();
}
