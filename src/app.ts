import express from 'express';
import { MemoryStore } from './store/memoryStore';
import { TelemetryTracker } from './telemetry/tracker';
import { TaskService, type Task } from './services/taskService';
import { UserService, type User } from './services/userService';
import { healthRouter } from './routes/health';
import { tasksRouter } from './routes/tasks';
import { usersRouter } from './routes/users';

export function createApp() {
  const app = express();
  app.use(express.json());

  const telemetry = new TelemetryTracker();

  const taskStore = new MemoryStore<Task>();
  const userStore = new MemoryStore<User>();

  const taskService = new TaskService(taskStore, telemetry);
  const userService = new UserService(userStore, telemetry);

  app.use(healthRouter());
  app.use(tasksRouter(taskService, telemetry));
  app.use(usersRouter(userService, telemetry));

  return { app, telemetry };
}
