import { useCallback, useEffect, useMemo, useRef } from "react";
import type Point from "../model/Point";

type Dot = Pick<Point, "x" | "y">;

function setUpPlayField(
  cxt: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  cxt.fillStyle = "rgba(0, 170, 45)";
  cxt.fillRect(0, 0, width, height);
}

function drawDots(dots: readonly Dot[], cxt: CanvasRenderingContext2D): void {
  const dotSize = 3;

  cxt.strokeStyle = "white";
  cxt.fillStyle = "white";
  dots.forEach((dot) => {
    cxt.beginPath();
    cxt.arc(dot.x, dot.y, dotSize, 0, Math.PI * 2, false);
    cxt.fill();
  });
  cxt.stroke();
}

function drawPitch(dots: readonly Dot[], cxt: CanvasRenderingContext2D): void {
  cxt.beginPath();
  cxt.strokeStyle = "white";
  cxt.lineWidth = 5;
  cxt.moveTo(dots[9].x, dots[9].y);
  cxt.lineTo(dots[9].x, dots[9].y);
  cxt.lineTo(dots[12].x, dots[12].y);
  cxt.lineTo(dots[3].x, dots[3].y);
  cxt.lineTo(dots[5].x, dots[5].y);
  cxt.lineTo(dots[14].x, dots[14].y);
  cxt.lineTo(dots[17].x, dots[17].y);
  cxt.lineTo(dots[107].x, dots[107].y);
  cxt.lineTo(dots[104].x, dots[104].y);
  cxt.lineTo(dots[113].x, dots[113].y);
  cxt.lineTo(dots[111].x, dots[111].y);
  cxt.lineTo(dots[102].x, dots[102].y);
  cxt.lineTo(dots[99].x, dots[99].y);
  cxt.lineTo(dots[9].x, dots[9].y);
  cxt.stroke();
}

function startDrawingMovesFromTheCenter(
  dots: readonly Dot[],
  cxt: CanvasRenderingContext2D,
): void {
  cxt.beginPath();
  cxt.moveTo(dots[58].x, dots[58].y);
  cxt.lineTo(dots[58].x, dots[58].y);
}

function drawBall(cxt: CanvasRenderingContext2D, ball: Dot): void {
  const dotSize = 4;
  cxt.beginPath();
  cxt.arc(ball.x, ball.y, dotSize, 0, Math.PI * 2, false);
  cxt.fill();
  cxt.stroke();
}

function clearCanvas(
  cxt: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  cxt.clearRect(0, 0, width, height);
}

const useCanvas = (points: readonly Point[]) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const dots = useMemo(() => [...points], [points]);

  const drawMoves = useCallback(
    (moves: readonly Dot[]) => {
      const canvas = canvasRef.current;
      const cxt = contextRef.current;
      if (canvas === null || cxt === null) {
        return;
      }
      clearCanvas(cxt, canvas.width, canvas.height);
      setUpPlayField(cxt, canvas.width, canvas.height);
      drawDots(dots, cxt);
      drawPitch(dots, cxt);
      startDrawingMovesFromTheCenter(dots, cxt);
      moves.forEach((move) => {
        cxt.lineTo(move.x, move.y);
        cxt.stroke();
      });
      const ball =
        moves[moves.length - 1] === undefined
          ? dots[58]
          : moves[moves.length - 1];
      drawBall(cxt, ball);
    },
    [dots],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null) {
      return;
    }
    const context = canvas.getContext("2d");
    if (context === null) {
      throw new Error("Canvas 2D context is not supported");
    }
    contextRef.current = context;
    drawMoves([]);
  }, [drawMoves]);

  return [canvasRef, drawMoves] as const;
};

export default useCanvas;
