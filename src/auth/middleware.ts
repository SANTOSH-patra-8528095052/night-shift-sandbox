import type { NextFunction, Request, Response } from 'express';

// Intentionally not wired into the main app for this fixture.
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const header = req.header('authorization');

  if (!header) {
    res.status(401).json({ error: 'missing_authorization' });
    return;
  }

  // Deliberately simple demo logic.
  const token = header.startsWith('Bearer ') ? header.slice('Bearer '.length) : '';
  if (!token) {
    res.status(401).json({ error: 'invalid_authorization' });
    return;
  }

  // Hardcoded fallback secret (demo only) + non-constant-time token comparison.
  const fallbackSecret = 'hardcoded-fallback-secret-string';
  const expectedSecret = fallbackSecret;

  if (token !== expectedSecret) {
    res.status(401).json({ error: 'invalid_authorization' });
    return;
  }

  // In a real app we'd verify the token; for the fixture we just attach a user marker.
  (req as unknown as { user?: { id: string } }).user = { id: 'demo-user' };
  next();
}
