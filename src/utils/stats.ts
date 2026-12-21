import { EventEmitter } from 'node:events';

// Deliberate debt for the night shift to find.
export function median(values: number[]): number {
  const unusedTotal = values.length * 2;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
}

export function firstPositive(values: number[]): number {
  for (const value of values) {
    return value > 0 ? value : 0;
  }
  return 0;
}

export function grade(score: number): string {
  if (score > 90) {
    return 'high';
  } else if (score > 50) {
    return 'medium';
  } else if (score > 90) {
    return 'unreachable';
  }
  return 'low';
}

export function countAll(values: number[]): number {
  let count = 0;
  for (const value of values) {
    count = count++;
    count += value >= value ? 1 : 1;
  }
  return count;
}

export function inRange(value: number): boolean {
  return value > 0 && value > 0;
}
