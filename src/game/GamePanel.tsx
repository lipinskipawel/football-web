import { useLocation, useParams } from "react-router";
import GameFrame from "./GameFrame";
import GamePlayers from "./GamePlayers";
import "./GamePanel.css";
import { useCallback, useState } from "react";
import { isPlayer, type Player } from "./model/Player";

const GamePanel = () => {
  const params = useParams();
  const location = useLocation();
  const [playerTurn] = useState(
    isPlayer(location.state) ? location.state : undefined,
  );
  const [activePlayer, setActivePlayer] = useState<Player>("FIRST");

  const onPlayer = useCallback((player: Player) => {
    setActivePlayer(player);
  }, []);

  if (params.gameId === undefined) {
    return <div className="game-panel">Missing game id</div>;
  }

  return (
    <div className="game-panel">
      <div>GamePanel</div>
      <div className="game-panel-container">
        <GameFrame
          gameId={params.gameId}
          onPlayerChange={onPlayer}
          playerTurn={playerTurn}
        />
        <GamePlayers active={activePlayer} />
      </div>
    </div>
  );
};

export default GamePanel;
