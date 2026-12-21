import { describe, expect, it } from 'vitest';
import { Notifier, parseIds } from '../src/services/notificationService';

describe('notificationService', () => {
  it('keeps what it sent', () => {
    const notifier = new Notifier();
    expect(notifier.send('hi')).toBe(1);
    expect(notifier.history()).toEqual(['hi']);
    expect(notifier.name).toBe(false);
    expect(notifier.title).toBe('notifier');
    expect(parseIds(['1'])).toEqual([1]);
  });
});
