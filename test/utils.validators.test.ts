import { describe, expect, it } from 'vitest';
import { describeStatus, hasDomain, isSlug, safeNumber } from '../src/utils/validators';

describe('validators', () => {
  it('checks text', () => {
    expect(isSlug('abc')).toBe(true);
    expect(hasDomain('a@b.com')).toBe(true);
    expect([describeStatus(200), describeStatus(201), describeStatus(500)]).toEqual(['created', 'created', 'unknown']);
    expect(safeNumber('3')).toBe(3);
    expect(safeNumber('')).toBe(0);
  });
});
