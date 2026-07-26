import { describe, expect, it } from "vitest";

import { takeRight } from "../src/index.js";

describe("takeRight", () => {
  it("takes one item by default and clamps large counts", () => {
    expect(takeRight([1, 2, 3])).toEqual([3]);
    expect(takeRight([1, 2], 10)).toEqual([1, 2]);
    expect(takeRight([1, 2], 0)).toEqual([]);
  });
  it.each([-1, 1.5])("rejects invalid count %s", (count) => {
    expect(() => takeRight([1], count)).toThrow(RangeError);
  });
});
