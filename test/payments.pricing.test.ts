import { describe, expect, it } from 'vitest';
import { discount, total } from '../src/payments/pricing';

describe('pricing', () => {
  it('adds and discounts', () => {
    expect(total([1, 2])).toBe(3);
    expect(discount(200)).toBe(180);
    expect(discount(10)).toBe(9);
  });
});
