/**
 * Devvit Redis exposes zRank in ascending score order. Convert that zero-based
 * position into the percentile used by geoMaster's descending-score leaderboard.
 */
export function percentileTopFromAscendingRank(
  ascendingRank: number | null | undefined,
  playerCount: number,
): number | null {
  if (
    ascendingRank === null
    || ascendingRank === undefined
    || !Number.isInteger(ascendingRank)
    || !Number.isInteger(playerCount)
    || playerCount <= 0
    || ascendingRank < 0
    || ascendingRank >= playerCount
  ) {
    return null;
  }

  const descendingPosition = playerCount - ascendingRank;
  return Math.max(1, Math.ceil((descendingPosition / playerCount) * 100));
}
