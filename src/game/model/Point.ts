import {
  DIRECTIONS,
  type Direction,
  differenceToDirection,
  directionToDifference,
} from "./Direction";

class Point {
  readonly x: number;
  readonly y: number;
  readonly index: number;
  readonly directions: Map<Direction, boolean>;

  constructor(x: number, y: number, index: number) {
    this.x = x;
    this.y = y;
    this.index = index;
    this.directions = new Map(DIRECTIONS.map((d) => [d, true]));
  }

  copy(): Point {
    const copy = new Point(this.x, this.y, this.index);
    this.directions.forEach((allowed, direction) => {
      copy.directions.set(direction, allowed);
    });
    return copy;
  }

  notAllowToMove(directionsArray: Direction[]): void {
    directionsArray.forEach((dir) => {
      this.directions.set(dir, false);
    });
  }

  computeDistance(x: number, y: number): number {
    return Math.sqrt(Math.pow(this.x - x, 2) + Math.pow(this.y - y, 2));
  }

  canMove(destinationIndex: number): boolean {
    const differenceBetweenPointsInIndex = destinationIndex - this.index;
    return (
      [...this.directions.entries()]
        .filter((e) => e[1] === true)
        .map((direction) => directionToDifference(direction[0]))
        .filter((diff) => diff === differenceBetweenPointsInIndex).length !== 0
    );
  }

  makeMove(destination: Point): void {
    const direction = differenceToDirection(destination.index - this.index);
    this.directions.set(direction, false);
  }

  /**
   * This method will return the array of directions that met given condition.
   *
   * @param point { Point } that will be examined
   * @param condition { Boolean } that will be checked
   */
  static filterDirections(point: Point, condition: boolean): Direction[] {
    return Array.from(point.directions.entries())
      .filter((el) => el[1] === condition)
      .map((el) => el[0]);
  }
}

export default Point;
