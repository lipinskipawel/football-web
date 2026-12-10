export const DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

// Union of the array's element types: "N" | "NE" | "E" | ... | "NW".
// `as const` keeps the literal values, and indexing the tuple type with
// `[number]` turns them into a union, so DIRECTIONS is the single source of truth.
//
// This is better version (because of compile time support) of
// export type Direction = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
export type Direction = (typeof DIRECTIONS)[number];

// How the point index changes when moving in a given direction (the board is 9 points wide).
// `Record<Direction, number>` makes the compiler require an entry for every direction.
const DIFFERENCES: Record<Direction, number> = {
  N: -9,
  NE: -8,
  E: 1,
  SE: 10,
  S: 9,
  SW: 8,
  W: -1,
  NW: -10,
};

export function directionToDifference(direction: Direction): number {
  return DIFFERENCES[direction];
}

/**
 * @throws {Error} when the difference does not match any direction,
 *                 i.e. the two points are not neighbours
 */
export function differenceToDirection(difference: number): Direction {
  const direction = DIRECTIONS.find((d) => DIFFERENCES[d] === difference);
  if (direction === undefined) {
    throw new Error(`No direction for index difference: ${difference}`);
  }
  return direction;
}
