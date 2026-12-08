import { describe, expect, it } from "vitest";
import { monthlyPayment, rentVsBuy } from "./rent-vs-buy";

describe("monthlyPayment", () => {
  it("matches the annuity formula", () => {
    expect(monthlyPayment(200_000, 6, 30)).toBeCloseTo(1199.1, 1);
  });
  it("handles a zero rate and an empty loan", () => {
    expect(monthlyPayment(120_000, 0, 10)).toBe(1000);
    expect(monthlyPayment(0, 5, 30)).toBe(0);
  });
});

describe("rentVsBuy", () => {
  it("derives loan, price-to-rent and the monthly gap from user inputs", () => {
    const r = rentVsBuy({ price: 300_000, depositFraction: 0.2, annualRatePct: 6, years: 30, monthlyRent: 1000 });
    expect(r.loan).toBe(240_000);
    expect(r.priceToAnnualRent).toBe(25);
    expect(r.monthlyGap).toBeCloseTo(r.monthlyPayment - 1000, 6);
  });
  it("returns 0 price-to-rent when no rent is entered", () => {
    expect(rentVsBuy({ price: 1, depositFraction: 0, annualRatePct: 1, years: 1, monthlyRent: 0 }).priceToAnnualRent).toBe(0);
  });
});
