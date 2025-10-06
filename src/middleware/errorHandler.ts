import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({ message: 'Validation error', errors: err.flatten() });
  }

  if (err instanceof Error) {
    // convert known business logic errors to 400
    if (
      err.message.includes('negative') ||
      err.message.includes('insufficient stock') ||
      err.message.includes('amount must be')
    ) {
      return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
  }

  return res.status(500).json({ message: 'Unknown error' });
}


