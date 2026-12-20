import { describe, expect, it } from 'vitest';
import { MemoryStore } from '../src/store/memoryStore';
import { TelemetryTracker } from '../src/telemetry/tracker';
import { UserService, type User } from '../src/services/userService';

describe('UserService', () => {
  it('creates users and tracks telemetry', () => {
    const telemetry = new TelemetryTracker();
    const service = new UserService(new MemoryStore<User>(), telemetry);

    const user = service.create({ name: 'Alice', email: 'alice@example.com' });
    expect(user.name).toBe('Alice');
    expect(user.email).toBe('alice@example.com');

    const names = telemetry.getEvents().map((e) => e.name);
    expect(names).toContain('user_created');
  });

  it('lists, gets, updates and removes users', () => {
    const telemetry = new TelemetryTracker();
    const service = new UserService(new MemoryStore<User>(), telemetry);

    const u = service.create({ name: 'Bob', email: 'bob@example.com' });
    expect(service.list()).toHaveLength(1);
    expect(service.get(u.id)?.id).toBe(u.id);

    const updated = service.update(u.id, { name: 'Bob2', email: 'bob2@example.com' });
    expect(updated.name).toBe('Bob2');
    expect(updated.email).toBe('bob2@example.com');

    service.remove(u.id);
    expect(service.get(u.id)).toBeUndefined();

    const names = telemetry.getEvents().map((e) => e.name);
    expect(names).toEqual(expect.arrayContaining(['user_updated', 'user_deleted']));
  });

  it('validates input', () => {
    const telemetry = new TelemetryTracker();
    const service = new UserService(new MemoryStore<User>(), telemetry);

    expect(() => service.create({ name: '', email: 'a@example.com' })).toThrow('name_required');
    expect(() => service.create({ name: 'a', email: 'invalid' })).toThrow('invalid_email');

    const u = service.create({ name: 'x', email: 'x@example.com' });
    expect(() => service.update('nope', { name: 'y' })).toThrow('not_found');
    expect(() => service.update(u.id, { name: ' ' })).toThrow('name_required');
    expect(() => service.update(u.id, { email: 'bad' })).toThrow('invalid_email');
  });
});
