import { describe, expect, it } from 'vitest';
import { countAll, firstPositive, grade, inRange, median } from '../src/utils/stats';

describe('stats', () => {
  it('finds the middle and the first positive', () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([])).toBe(0);
    expect(firstPositive([4])).toBe(4);
    expect(firstPositive([-1])).toBe(0);
    expect(firstPositive([])).toBe(0);
  });

  it('grades and counts', () => {
    expect([grade(95), grade(60), grade(10)]).toEqual(['high', 'medium', 'low']);
    expect(countAll([1, 2])).toBe(2);
    expect(inRange(1)).toBe(true);
    expect(inRange(-1)).toBe(false);
  });
});
