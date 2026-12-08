import { describe, expect, it } from "vitest";
import { budgetFill, depositCovered, nearestPoint, roundThousand, shortPercent, yearsOfPay } from "../home-viz";

describe("home-viz", () => {
  it("yearsOfPay rounds to one decimal and guards zero income", () => {
    expect(yearsOfPay(450000, 58000)).toBe(7.8);
    expect(yearsOfPay(450000, 0)).toBe(0);
  });
  it("budgetFill clamps to 2..100", () => {
    expect(budgetFill(0, 100)).toBe(2);
    expect(budgetFill(50, 100)).toBe(50);
    expect(budgetFill(500, 100)).toBe(100);
  });
  it("shortPercent is 0 when within reach", () => {
    expect(shortPercent(150, 100)).toBe(0);
    expect(shortPercent(25, 100)).toBe(75);
  });
  it("nearestPoint picks the closest year", () => {
    const s = [{ year: 1990, priceToIncome: 4 }, { year: 2000, priceToIncome: 5 }, { year: 2010, priceToIncome: 6 }];
    expect(nearestPoint(s, 1996)?.year).toBe(2000);
    expect(nearestPoint([], 1996)).toBeNull();
  });
  it("depositCovered caps savings at the need", () => {
    expect(depositCovered(100000, 400000, 0.1)).toEqual({ have: 40000, need: 40000 });
    expect(depositCovered(10000, 400000, 0.1)).toEqual({ have: 10000, need: 40000 });
  });
  it("roundThousand", () => {
    expect(roundThousand(24600)).toBe(25000);
  });
});
