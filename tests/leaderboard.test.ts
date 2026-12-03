import { describe, expect, it } from 'vitest';
import { percentileTopFromAscendingRank } from '../src/shared/leaderboard';

describe('leaderboard percentile conversion', () => {
  it('converts the highest ascending rank to the best descending percentile', () => {
    expect(percentileTopFromAscendingRank(9, 10)).toBe(10);
    expect(percentileTopFromAscendingRank(99, 100)).toBe(1);
  });

  it('converts the lowest ascending rank to the bottom percentile', () => {
    expect(percentileTopFromAscendingRank(0, 10)).toBe(100);
  });

  it('returns null for missing or invalid ranks', () => {
    expect(percentileTopFromAscendingRank(null, 10)).toBeNull();
    expect(percentileTopFromAscendingRank(undefined, 10)).toBeNull();
    expect(percentileTopFromAscendingRank(-1, 10)).toBeNull();
    expect(percentileTopFromAscendingRank(10, 10)).toBeNull();
    expect(percentileTopFromAscendingRank(1, 0)).toBeNull();
  });
});
