import useWebSocket from "./hooks/useWebSocket";
import { useCallback, useState } from "react";
import config from "./config";
import Player from "./Player";
import { useNavigate } from "react-router";
import useLocalStorage from "./hooks/useLocalStorage";
import {
  type PlayPairing,
  type RequestToPlay,
  type WaitingPlayers,
  isPlayPairing,
  isWaitingPlayers,
} from "./api/lobby";
import type { Player as GamePlayer } from "./game/model/Player";

const PlayerList = () => {
  const navigate = useNavigate();
  const [players, setPlayers] = useState<WaitingPlayers["players"]>([]);

  const [nickname] = useLocalStorage("nickname", "anonymous");
  const getPlayerTurn = useCallback(
    (pairing: PlayPairing): GamePlayer => {
      if (nickname === pairing.first.username) {
        return "FIRST";
      }
      return "SECOND";
    },
    [nickname],
  );
  const onDataCallback = useCallback(
    (data: unknown) => {
      if (isWaitingPlayers(data)) {
        setPlayers(data.players);
      } else if (isPlayPairing(data)) {
        navigate(data.redirectEndpoint, { state: getPlayerTurn(data) });
      }
    },
    [navigate, getPlayerTurn],
  );

  const { send, error } = useWebSocket<unknown, RequestToPlay>(
    config.webSocket.lobbyUrl,
    onDataCallback,
  );

  const onClickPlayer = (clickedUsername: string) => {
    send({
      opponent: {
        username: clickedUsername,
      },
    });
  };

  return (
    <div>
      {error && <div>Error</div>}
      {players.map((player) => (
        <Player
          key={player.username}
          nickname={player.username}
          onClickCallback={onClickPlayer}
        />
      ))}
    </div>
  );
};

export default PlayerList;
