import { describe, expect, it } from 'vitest';
import { MemoryStore } from '../src/store/memoryStore';
import { TelemetryTracker } from '../src/telemetry/tracker';
import { TaskService, type Task } from '../src/services/taskService';

describe('TaskService', () => {
  it('creates tasks and tracks telemetry', () => {
    const telemetry = new TelemetryTracker();
    const service = new TaskService(new MemoryStore<Task>(), telemetry);

    const task = service.create({ title: 'Build API' });
    expect(task.title).toBe('Build API');
    expect(task.status).toBe('todo');

    const events = telemetry.getEvents().map((e) => e.name);
    expect(events).toContain('task_created');
  });

  it('lists, gets, updates and removes tasks', () => {
    const telemetry = new TelemetryTracker();
    const service = new TaskService(new MemoryStore<Task>(), telemetry);

    const created = service.create({ title: 'T1', status: 'in_progress', description: 'd' });
    expect(service.list()).toHaveLength(1);
    expect(service.get(created.id)?.id).toBe(created.id);

    const updated = service.update(created.id, { title: 'T1-updated', status: 'done' });
    expect(updated.title).toBe('T1-updated');
    expect(updated.status).toBe('done');

    service.remove(created.id);
    expect(service.get(created.id)).toBeUndefined();

    const names = telemetry.getEvents().map((e) => e.name);
    expect(names).toEqual(expect.arrayContaining(['task_updated', 'task_deleted']));
  });

  it('validates input', () => {
    const telemetry = new TelemetryTracker();
    const service = new TaskService(new MemoryStore<Task>(), telemetry);

    expect(() => service.create({ title: '' })).toThrow('title_required');
    expect(() => service.create({ title: 'x', status: 'invalid' as any })).toThrow('invalid_status');

    const t = service.create({ title: 'x' });
    expect(() => service.update('nope', { title: 'y' })).toThrow('not_found');
    expect(() => service.update(t.id, { title: ' ' })).toThrow('title_required');
    expect(() => service.update(t.id, { status: 'invalid' as any })).toThrow('invalid_status');
  });
});
