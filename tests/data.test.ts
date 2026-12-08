import { describe, it, expect } from 'vitest';
import { standsData } from '../src/data/stands';
describe('Exhibition Data', () => {
  it('contains 16 stands', () => expect(standsData.length).toBe(16));
  it('has unique IDs', () => {
    const ids = standsData.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('respects pavilion bounds', () => {
    standsData.forEach(s => {
      expect(Math.abs(s.position[0])).toBeLessThanOrEqual(18);
      expect(Math.abs(s.position[2])).toBeLessThanOrEqual(13);
    });
  });
});
