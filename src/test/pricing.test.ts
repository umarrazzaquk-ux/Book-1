import { describe, expect, it } from "vitest";
import { cartTotals } from "@/lib/pricing";

describe("cartTotals", () => {
  it("charges Rs. 250 shipping below Rs. 5,000", () => {
    expect(cartTotals(4999)).toMatchObject({ shipping: 250, total: 5249, remaining: 1 });
  });
  it("ships free at Rs. 5,000 and above", () => {
    expect(cartTotals(5000)).toMatchObject({ shipping: 0, total: 5000 });
  });
  it("charges nothing for an empty cart", () => {
    expect(cartTotals(0).total).toBe(0);
  });
});
