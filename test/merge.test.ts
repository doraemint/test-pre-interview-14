import { describe, expect, it } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three collections into ascending order", () => {
    expect(merge([9, 7, 5, 3, 1], [0, 2, 4, 6, 8], [10, 11, 12])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
  });

  it("handles duplicate values across collections", () => {
    expect(merge([7, 5, 5, 1], [1, 2, 5], [0, 5, 9])).toEqual([
      0, 1, 1, 2, 5, 5, 5, 5, 7, 9,
    ]);
  });

  it("handles empty collections", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([5, 3, 1], [], [])).toEqual([1, 3, 5]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [4, 5, 6])).toEqual([4, 5, 6]);
  });

  it("handles negative numbers and zero", () => {
    expect(merge([4, 0, -3], [-5, -1, 2], [-2, 3, 7])).toEqual([
      -5, -3, -2, -1, 0, 2, 3, 4, 7,
    ]);
  });

  it("handles collections with uneven lengths", () => {
    expect(merge([20, 10, 1], [2, 3, 4, 5, 6], [7, 8])).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 10, 20,
    ]);
  });

  it("handles cases where all values are the same", () => {
    expect(merge([5, 5, 5], [5, 5], [5, 5, 5, 5])).toEqual([
      5, 5, 5, 5, 5, 5, 5, 5, 5,
    ]);
  });

  it("interleaves values correctly across all three collections", () => {
    expect(merge([15, 12, 9, 6, 3], [1, 4, 7, 10, 13], [2, 5, 8, 11, 14])).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
    ]);
  });

  it("does not mutate the input arrays", () => {
    const collection_1 = [9, 7, 5, 3, 1];
    const collection_2 = [0, 2, 4, 6, 8];
    const collection_3 = [10, 11, 12];

    merge(collection_1, collection_2, collection_3);

    expect(collection_1).toEqual([9, 7, 5, 3, 1]);
    expect(collection_2).toEqual([0, 2, 4, 6, 8]);
    expect(collection_3).toEqual([10, 11, 12]);
  });
});
