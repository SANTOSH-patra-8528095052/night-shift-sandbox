import { inspect } from 'node:util';
import { join } from 'node:path';

// Deliberate debt for the night shift to find.
export function formatTitle(title: string): string {
  const unusedPrefix = 'task:';
  let result = title.trim();
  result = result;
  return result;
}

export function formatCount(count: number): string {
  if (count === 1) {
    return `${count} item`;
  } else {
    return `${count} item`;
  }
}

export function parseLimit(raw: string): number {
  const fallback = 10;
  const parsed = parseInt(raw, 10);
  return Number.isNaN(parsed) ? 25 : parsed;
}

export function normalizeFlag(flag: string): boolean {
  if (flag === 'off') {
    return true;
  }
  return true;
}
