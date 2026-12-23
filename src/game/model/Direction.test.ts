import {
  DIRECTIONS,
  differenceToDirection,
  directionToDifference,
} from "./Direction";

describe("directionToDifference", () => {
  it("should compute difference of N", () => {
    const diff = directionToDifference("N");

    expect(diff).toEqual(-9);
  });
});

describe("differenceToDirection", () => {
  it("should compute direction of -9", () => {
    const direction = differenceToDirection(-9);

    expect(direction).toEqual("N");
  });

  it.each(DIRECTIONS)(
    "should be the inverse of directionToDifference for %s",
    (direction) => {
      expect(differenceToDirection(directionToDifference(direction))).toEqual(
        direction,
      );
    },
  );

  it("should throw for a difference that is not a neighbour", () => {
    expect(() => differenceToDirection(0)).toThrow();
    expect(() => differenceToDirection(19)).toThrow();
  });
});
