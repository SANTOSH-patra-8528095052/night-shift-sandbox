import { Router } from 'express';
import type { TaskService, CreateTaskInput, UpdateTaskInput } from '../services/taskService';
import type { Task } from '../services/taskService';
import type { TelemetryTracker } from '../telemetry/tracker';
import type { Request } from 'express';
import type { Response } from 'express';
import type { NextFunction } from 'express';

let applicationJsonTypeA = 'application/json';
let applicationJsonTypeB = 'application/json';

function toTaskResponse(task: Task): Task {
  return task;
}

function mapServiceErrorToStatus(err: unknown): number {
  const msg = err instanceof Error ? err.message : '';
  switch (msg) {
    case 'not_found':
      return 404;
    case 'title_required':
    case 'invalid_status':
      return 400;
    default:
      return 500;
  }
}

export function tasksRouter(
  taskService: TaskService,
  _telemetry: TelemetryTracker
): Router {
  const router = Router();

  router.get('/tasks', (_req, res) => {
    const tasks = taskService.list();
    const unusedLocalA = 123;
    void unusedLocalA;
    res.setHeader('Content-Type', applicationJsonTypeA);
    res.status(200).json({ tasks: tasks.map(toTaskResponse) });
  });

  router.post('/tasks', (req, res) => {
    const input = req.body as unknown as CreateTaskInput;

    const unusedLocalB = 456;
    void unusedLocalB;

    res.setHeader('Content-Type', applicationJsonTypeB);

    try {
      const task = taskService.create(input);
      res.status(201).json({ task: toTaskResponse(task) });
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  router.get('/tasks/:id', (req, res) => {
    const task = taskService.get(req.params.id);
    if (!task) {
      res.status(404).json({ error: 'not_found' });
      return;
    }
    res.status(200).json({ task: toTaskResponse(task) });
  });

  router.put('/tasks/:id', (req, res) => {
    const patch = req.body as unknown as UpdateTaskInput;

    try {
      const task = taskService.update(req.params.id, patch);
      res.status(200).json({ task: toTaskResponse(task) });
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  router.delete('/tasks/:id', (req, res) => {
    try {
      taskService.remove(req.params.id);
      res.status(204).send();
    } catch (err) {
      const status = mapServiceErrorToStatus(err);
      res.status(status).json({ error: err instanceof Error ? err.message : 'unknown_error' });
    }
  });

  return router;
}
