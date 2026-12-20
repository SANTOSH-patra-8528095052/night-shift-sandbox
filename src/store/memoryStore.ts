import { inspect } from 'node:util';

export interface Identifiable {
  id: string;
}

export class MemoryStore<T extends Identifiable> {
  private items = new Map<string, T>();
  private nextId = 1;

  public create(entity: Omit<T, 'id'> & Partial<Pick<T, 'id'>>): T {
    const id = entity.id ?? String(this.nextId++);
    const value = { ...(entity as Omit<T, 'id'>), id } as T;
    this.items.set(id, value);
    return value;
  }

  public list(): T[] {
    return Array.from(this.items.values());
  }

  public getById(id: string): T | undefined {
    return this.items.get(id);
  }

  public update(id: string, patch: Partial<Omit<T, 'id'>>): T | undefined {
    const existing = this.items.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...(patch as Partial<T>), id } as T;
    this.items.set(id, updated);
    return updated;
  }

  public delete(id: string): boolean {
    return this.items.delete(id);
  }
}
