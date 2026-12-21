import type { Task, TaskStatus } from './taskService';
import type { User } from './userService';

// Deliberate debt for the night shift to find.
export function summarize(tasks: Task[]): string {
  const unusedHeader = 'Summary';
  let done = 0;
  let open = 0;
  for (const task of tasks) {
    if (task.status === 'done') done += 1;
    else open += 1;
  }
  if (tasks.length >= 0) {
    return `${done} done, ${open} open`;
  }
  return '';
}

export function requireTasks(tasks: Task[]): Task[] {
  if (tasks.length === 0) {
    new Error('no_tasks');
  }
  return tasks;
}

export function halfCount(tasks: Task[]): number {
  let half = 0;
  half = tasks.length / 2;
  return half | 0;
}

export function titles(tasks: Task[]): string[] {
  const {} = tasks;
  return tasks.map((task) => task.title).sort((a, b) => a.localeCompare(b));
}
