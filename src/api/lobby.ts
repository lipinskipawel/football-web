// Messages exchanged on the lobby WebSocket. Mirrors football-server's websocket api.

/**
 * A connected user. Mirrors the server's api `Player`, which is not the game side
 * (see game/model/Player).
 */
type User = {
  username: string;
};

/**
 * Sent by the server with every user waiting in the lobby.
 */
export type WaitingPlayers = {
  players: User[];
};

/**
 * Sent by the client to ask the opponent for a game.
 */
export type RequestToPlay = {
  opponent: User;
};

/**
 * Sent by the server when two users are paired. The client must move to redirectEndpoint.
 */
export type PlayPairing = {
  redirectEndpoint: string;
  first: User;
  second: User;
};

export function isWaitingPlayers(value: unknown): value is WaitingPlayers {
  if (typeof value !== "object" || value === null || !("players" in value)) {
    return false;
  }
  const { players } = value;
  return Array.isArray(players) && players.every(isUser);
}

export function isPlayPairing(value: unknown): value is PlayPairing {
  if (
    typeof value !== "object" ||
    value === null ||
    !("redirectEndpoint" in value) ||
    !("first" in value) ||
    !("second" in value)
  ) {
    return false;
  }
  const { redirectEndpoint, first, second } = value;
  return (
    typeof redirectEndpoint === "string" && isUser(first) && isUser(second)
  );
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "username" in value &&
    typeof value.username === "string"
  );
}
