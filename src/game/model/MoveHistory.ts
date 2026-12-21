import Point from "./Point";
import { type Direction, differenceToDirection } from "./Direction";
import type { Player } from "./Player";

/**
 * This class is able to record all moves that has been made.
 * It acts like the history of moves made on the game.
 */
class MoveHistory {
  private points: Point[];
  private bucketOfMoves: Direction[][];

  constructor(initialPoint: Point) {
    this.points = [initialPoint];
    this.bucketOfMoves = [[]];
  }

  copy(): MoveHistory {
    const copy = new MoveHistory(this.points[0]);
    copy.points = [...this.points];
    // copy each bucket too: register() pushes into the last bucket,
    // so sharing inner arrays would leak moves made on the copy into the original
    copy.bucketOfMoves = this.bucketOfMoves.map((bucket) => [...bucket]);
    return copy;
  }

  /**
   * This method is the API entry point of {@link MoveHistory} class.
   * This method takes a { Point } and stores it.
   * This method will automatically detects moves made in other turns and it will
   * put them into a separate bucket. All buckets are kept in bucketOfMoves.
   * Example content of the bucketOfMoves is as follow:
   * [["N"], ["W"], ["SE", "E"], ["N"], ["E"]]. Bucket is defined as an array of directions.
   *
   * @param point { Point } that will be stored
   */
  register(point: Point): void {
    const lastPoint = this.points[this.points.length - 1];
    this.points.push(point);
    const direction = differenceToDirection(point.index - lastPoint.index);

    if (this.bucketOfMoves.length === 1 && this.bucketOfMoves[0].length === 0) {
      this.takeLastMoveBucket().push(direction);
      this.bucketOfMoves.push([]);
    } else if (this.isNextPlayer(point)) {
      this.takeLastMoveBucket().push(direction);
      this.bucketOfMoves.push([]);
    } else {
      this.takeLastMoveBucket().push(direction);
    }
  }

  /**
   * This method selects the last bucket of moves from the bucketOfMoves.
   *
   * @returns last set of moves as an { Array }
   */
  private takeLastMoveBucket(): Direction[] {
    return this.bucketOfMoves[this.bucketOfMoves.length - 1];
  }

  private isNextPlayer(point: Point): boolean {
    return (
      this.isGoalArea(point.index) ||
      Point.filterDirections(point, false).length === 1 ||
      Point.filterDirections(point, true).length === 8 ||
      Point.filterDirections(point, true).length === 0
    );
  }

  private isGoalArea(index: number): boolean {
    return (
      index === 3 ||
      index === 4 ||
      index === 5 ||
      index === 111 ||
      index === 112 ||
      index === 113
    );
  }

  /**
   * This method will return all previously stored points by the {@link MoveHistory#register} method.
   *
   * @returns array of { Point }'s. This array contains initialPoint as well as all registered points
   */
  getAllPoints(): Point[] {
    return this.points;
  }

  /**
   * This method will return the sequence of directions that represents the exact movement of the ball.
   * Directions are encoded by using { String } characters.
   *
   * @returns double array { Array } of moves
   */
  getAllDirections(): Direction[][] {
    const moveBuckets = [...this.bucketOfMoves];
    if (
      moveBuckets.length !== 1 &&
      moveBuckets[moveBuckets.length - 1].length === 0
    ) {
      moveBuckets.pop();
    }
    return moveBuckets;
  }

  /**
   * This method will compute whether current player to move is first or second.
   *
   * Each turn opens a new bucket of moves and the first bucket belongs to the
   * first player, so an odd number of buckets means it is the first player's turn.
   */
  currentPlayer(): Player {
    return this.bucketOfMoves.length % 2 === 1 ? "FIRST" : "SECOND";
  }
}

export default MoveHistory;
