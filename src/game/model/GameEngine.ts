import MoveHistory from "./MoveHistory";
import Point from "./Point";
import { type Direction, directionToDifference } from "./Direction";
import preparePoint from "./StartingPoints";

/**
 * This is main abstraction used to play a game.
 * This class is responsible for two things:
 *   - performing conversion between x,y canvas coordinates to logical point { Point }
 *   - ensuring all the game invariants holds at any time
 */
class GameEngine {
  readonly points: Point[];
  readonly moveHistory: MoveHistory;
  private ball: Point;

  private constructor(
    points: Point[],
    moveHistory: MoveHistory,
    ball: Point
  ) {
    this.points = points;
    this.moveHistory = moveHistory;
    this.ball = ball;
  }

  static create(width: number, height: number): GameEngine {
    const points = GameEngine.getAllPoints(width, height);
    const ball = points[58];
    return new GameEngine(points, new MoveHistory(ball), ball);
  }

  copy(): GameEngine {
    const points = this.points.map((point) => point.copy());
    return new GameEngine(
      points,
      this.moveHistory.copy(),
      points[this.ball.index]
    );
  }

  toPoint(x: number, y: number): Point {
    const realCoordinates = this.points
      .map((point, index) => {
        const distance = point.computeDistance(x, y);
        const result = { distance: distance, index: index };
        return result;
      })
      .sort((a, b) => {
        return a.distance - b.distance;
      })
      .slice(0, 4);
    return this.points[realCoordinates[0].index];
  }

  /**
   * This method will convert directions to Point's.
   *
   * @param directions is an array of Directions such as [N, NE, E, SE, S, SW, W, NE]
   * @return array of Point's
   */
  toPoints(directions: Direction[]): Point[] {
    let virtualBallPosition = this.ball.index;
    return directions
      .map((dir) => directionToDifference(dir))
      .map((diff) => this.points[(virtualBallPosition += diff)]);
  }

  /**
   * This method return an array of points.
   * Those points represent the ball movement throughout the game.
   *
   * @returns array of { Point }'s
   */
  getPointsThatWereClicked(): Point[] {
    return this.moveHistory.getAllPoints();
  }

  /**
   * This method creates all logical { Point }'s that are needed to represent the game state.
   */
  static getAllPoints(width: number, height: number): Point[] {
    const x = GameEngine.computeXes(width);
    const y = GameEngine.computeYes(height);
    let index = 0;
    const points: Point[] = [];

    for (let i = 0; i < y.length; i++) {
      for (let j = 0; j < x.length; j++) {
        const point = new Point(x[j], y[i], index);
        points.push(preparePoint(point));
        index++;
      }
    }
    return points;
  }

  private static computeXes(width: number): number[] {
    const spaceBetweenDots = width / 9;
    const startingPoint = spaceBetweenDots / 2;
    const xes = new Array<number>(9);

    for (let i = 0; i < 9; i++) {
      xes[i] = startingPoint + spaceBetweenDots * i;
    }
    return xes;
  }

  private static computeYes(height: number): number[] {
    const spaceBetweenDots = height / 13;
    const startingPoint = spaceBetweenDots / 2;
    const yes = new Array<number>(13);

    for (let i = 0; i < 13; i++) {
      yes[i] = startingPoint + spaceBetweenDots * i;
    }
    return yes;
  }

  makeMove(point: Point): void {
    // use this engine's own point: the given one may come from another engine (see copy())
    const destination = this.points[point.index];
    this.ball.makeMove(destination);
    destination.makeMove(this.ball);
    this.ball = destination;
    this.moveHistory.register(destination);
  }

  /**
   * This method will always return an array of current player moves.
   *
   * @returns moves as { Array }
   */
  currentPlayerMoves(): Direction[] {
    const moves = this.moveHistory.getAllDirections();
    return moves[moves.length - 1];
  }

  canMove(point: Point): boolean {
    return this.ball.canMove(point.index);
  }

  /**
   * This method will check whether the ball can move to given directions.
   *
   * @param directions is an array of {String}. Possible strings are [N, NE, E, SE, S, SW, W, NW]
   * @return bool, true only when ball can be moved by given directions otherwise false
   */
  canMoveToDirections(directions: Direction[]): boolean {
    const copy = this.copy();
    return this.toPoints(directions).every((point) => {
      if (copy.canMove(point)) {
        copy.makeMove(point);
        return true;
      }
      return false;
    });
  }

  /**
   * This method is able to return current player that is allowed to move.
   *
   * @returns 1 or 0 as { Number }, 1 when first player to move, 0 when second player to move
   */
  currentPlayer(): number {
    return this.moveHistory.currentPlayer();
  }
}

export default GameEngine;
