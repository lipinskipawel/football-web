import { DIRECTIONS, type Direction } from "../game/model/Direction";

// Messages exchanged on the game WebSocket. Mirrors football-server's websocket api.

/**
 * A turn sent between the players. Mirrors the server's `GameMove`.
 */
export type GameMove = {
  move: Direction[];
};

export function isGameMove(value: unknown): value is GameMove {
  if (typeof value !== "object" || value === null || !("move" in value)) {
    return false;
  }
  const { move } = value;
  return Array.isArray(move) && move.length > 0 && move.every(isDirection);
}

function isDirection(value: unknown): value is Direction {
  return DIRECTIONS.some((direction) => direction === value);
}
