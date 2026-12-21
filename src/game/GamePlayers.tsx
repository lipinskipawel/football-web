import GamePlayer from "./GamePlayer";
import type { Player } from "./model/Player";

type Props = {
  active: Player;
};

const GamePlayers = ({ active }: Props) => {
  const computeBackground = (condition: boolean) => {
    if (condition) {
      return "#b9f5bf";
    } else {
      return "#ffffff";
    }
  };

  return (
    <div className="game-player">
      <GamePlayer
        username="first"
        background={computeBackground(active === "FIRST")}
      />
      <GamePlayer
        username="second"
        background={computeBackground(active === "SECOND")}
      />
    </div>
  );
};

export default GamePlayers;
