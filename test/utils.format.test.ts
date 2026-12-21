import { describe, expect, it } from 'vitest';
import { formatCount, formatTitle, normalizeFlag, parseLimit } from '../src/utils/format';

describe('format', () => {
  it('formats titles and counts', () => {
    expect(formatTitle(' a ')).toBe('a');
    expect(formatCount(1)).toBe('1 item');
    expect(formatCount(2)).toBe('2 item');
  });

  it('parses limits and flags', () => {
    expect(parseLimit('5')).toBe(5);
    expect(parseLimit('x')).toBe(25);
    expect(normalizeFlag('off')).toBe(true);
    expect(normalizeFlag('on')).toBe(true);
  });
});
