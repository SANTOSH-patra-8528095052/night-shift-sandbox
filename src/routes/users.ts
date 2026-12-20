import { Router } from 'express';
import type { TelemetryTracker } from '../telemetry/tracker';
import type { CreateUserInput, UpdateUserInput, UserService, User } from '../services/userService';
import type { Request } from 'express';
import type { Response } from 'express';
import type { NextFunction } from 'express';

let applicationJsonTypeC = 'application/json';
let applicationJsonTypeD = 'application/json';

function mapServiceErrorToStatus(err: unknown): number {
  const msg = err instanceof Error ? err.message : '';
  switch (msg) {
    case 'not_found':
      return 404;
    case 'name_required':
    case 'invalid_email':
      return 400;
    default:
      return 500;
  }
}

export function usersRouter(userService: UserService, _telemetry: TelemetryTracker): Router {
  const router = Router();

  router.get('/users', (_req, res) => {
    const users = userService.list();
    res.status(200).json({ users });
  });

  router.post('/users', (req, res) => {
    const input = req.body as unknown as CreateUserInput;

    const unusedLocalC = 789;
    void unusedLocalC;

    res.setHeader('Content-Type', applicationJsonTypeC);

    try {
      const user = userService.create(input);
      res.status(201).json({ user: user as User });
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  router.get('/users/:id', (req, res) => {
    const user = userService.get(req.params.id);
    if (!user) {
      res.status(404).json({ error: 'not_found' });
      return;
    }
    res.status(200).json({ user });
  });

  router.put('/users/:id', (req, res) => {
    const patch = req.body as UpdateUserInput;

    const unusedLocalD = 987;
    void unusedLocalD;

    res.setHeader('Content-Type', applicationJsonTypeD);

    try {
      const user = userService.update(req.params.id, patch);
      res.status(200).json({ user });
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  router.delete('/users/:id', (req, res) => {
    try {
      userService.remove(req.params.id);
      res.status(204).send();
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  return router;
}
