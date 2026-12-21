import { describe, expect, it } from 'vitest';
import { halfCount, requireTasks, summarize, titles } from '../src/services/reportService';
import type { Task } from '../src/services/taskService';

const task = (title: string, status: Task['status']): Task => ({ id: title, title, status, createdAt: '2026-01-01' });

describe('reportService', () => {
  it('summarizes and lists tasks', () => {
    const tasks = [task('b', 'done'), task('a', 'todo')];
    expect(summarize(tasks)).toBe('1 done, 1 open');
    expect(titles(tasks)).toEqual(['a', 'b']);
    expect(halfCount(tasks)).toBe(1);
    expect(requireTasks(tasks)).toBe(tasks);
    expect(requireTasks([])).toEqual([]);
  });
});
