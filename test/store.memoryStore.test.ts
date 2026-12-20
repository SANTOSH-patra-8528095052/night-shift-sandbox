import { describe, expect, it } from 'vitest';
import { MemoryStore } from '../src/store/memoryStore';

type Item = { id: string; value: string };

describe('MemoryStore', () => {
  it('creates items and lists them', () => {
    const store = new MemoryStore<Item>();
    const a = store.create({ value: 'a' });
    const b = store.create({ value: 'b' });

    expect(a.id).toBe('1');
    expect(b.id).toBe('2');
    expect(store.list()).toEqual([a, b]);
  });

  it('gets items by id', () => {
    const store = new MemoryStore<Item>();
    const a = store.create({ value: 'a' });

    expect(store.getById(a.id)).toEqual(a);
    expect(store.getById('nope')).toBeUndefined();
  });

  it('updates and deletes items', () => {
    const store = new MemoryStore<Item>();
    const a = store.create({ value: 'a' });

    const updated = store.update(a.id, { value: 'updated' });
    expect(updated?.value).toBe('updated');

    expect(store.delete(a.id)).toBe(true);
    expect(store.getById(a.id)).toBeUndefined();

    expect(store.delete('missing')).toBe(false);
  });
});
