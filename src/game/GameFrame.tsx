import { type MouseEvent, useCallback, useState } from "react";
import config from "../config";
import { type GameMove, isGameMove } from "../api/game";
import useWebSocket from "../hooks/useWebSocket";
import type { Direction } from "./model/Direction";
import GameEngine from "./model/GameEngine";
import type { Player } from "./model/Player";
import useCanvas from "./ui/useCanvas";

const width: number = 500;
const height: number = 600;

type Props = {
  gameId: string;
  onPlayerChange: (player: Player) => void;
  playerTurn: Player | undefined;
};

/**
 * This component is responsible for displaying a game field as well as using
 * network (useWebSocket) to communicate with the opponent about the game state changes.
 *
 * It understands clicks on the game field made by user as moves to make and draw.
 * It understands received moves from opponent as moves to make and draw.
 *
 * This component makes and validates moves by using GameEngine.
 * This component draws moves by using useCanvas hook.
 */
const GameFrame = ({ gameId, onPlayerChange, playerTurn }: Props) => {
  const [engine, setEngine] = useState(GameEngine.create(width, height));
  const [canvasRef, drawMoves] = useCanvas(engine.points);
  const dataReceivedFromOpponent = useCallback(
    (data: unknown) => {
      if (isGameMove(data)) {
        const canMove = engine.canMoveToDirections(data.move);
        if (canMove) {
          const points = engine.toPoints(data.move);
          points.forEach((point) => engine.makeMove(point));
          setEngine(engine);
          drawMoves(engine.getPointsThatWereClicked());
          onPlayerChange(engine.currentPlayer());
        }
      }
    },
    [engine, drawMoves, onPlayerChange],
  );
  const { send } = useWebSocket<unknown, GameMove>(
    `${config.webSocket.serverUrl}/game/${gameId}`,
    dataReceivedFromOpponent,
  );

  const onClick = ({ nativeEvent }: MouseEvent<HTMLCanvasElement>) => {
    nativeEvent.stopPropagation();
    const { offsetX, offsetY } = nativeEvent;
    const point = engine.toPoint(offsetX, offsetY);
    const canMove = engine.canMove(point);
    if (canMove && engine.currentPlayer() === playerTurn) {
      engine.makeMove(point);
      setEngine(engine);
      drawMoves(engine.getPointsThatWereClicked());
      onPlayerChange(engine.currentPlayer());
      send(moveEnvelop(engine.currentPlayerMoves()));
    }
  };

  const moveEnvelop = (arrayOfMoves: Direction[]): GameMove => {
    return { move: arrayOfMoves };
  };

  return (
    <div className="game-frame">
      <canvas
        onClick={onClick}
        ref={canvasRef}
        width={width}
        height={height}
      ></canvas>
    </div>
  );
};

export default GameFrame;
