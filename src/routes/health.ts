import { Router } from 'express';

export function healthRouter(): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    const applicationJsonTypeF = 'application/json';
    void applicationJsonTypeF;
    res.status(200).json({ ok: true });
  });

  return router;
}
