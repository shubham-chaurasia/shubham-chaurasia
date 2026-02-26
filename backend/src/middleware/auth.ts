/** Purpose: API key guard middleware for analyze endpoint. */
import type { Request, Response, NextFunction } from 'express';

export function apiKeyGuard(req: Request, res: Response, next: NextFunction): void {
  const required = process.env.API_KEY;
  if (!required) return next();
  if (req.header('x-api-key') !== required) {
    res.status(401).json({ error: 'invalid_api_key' });
    return;
  }
  next();
}
