/** Returns a new array containing at most the last count items. */
export function takeRight<T>(values: readonly T[], count = 1): T[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Take count must be a non-negative integer");
  }
  if (count === 0) return [];
  return values.slice(-count);
}
