/**
 * A side in the game. Mirrors the game engine's `enum Player { FIRST, SECOND }`.
 */
export type Player = "FIRST" | "SECOND";

export function isPlayer(value: unknown): value is Player {
  return value === "FIRST" || value === "SECOND";
}

export function opposite(player: Player): Player {
  return player === "FIRST" ? "SECOND" : "FIRST";
}
