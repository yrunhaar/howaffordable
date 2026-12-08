import { describe, expect, it } from "vitest";
import { priceToIncomeHistory, rollForward, toQuarter } from "./rollforward";

describe("toQuarter", () => {
  it("maps months, dates and quarter labels", () => {
    expect(toQuarter("2026-08")).toBe("2026-Q3");
    expect(toQuarter("2026-07-01")).toBe("2026-Q3");
    expect(toQuarter("2026M01")).toBe("2026-Q1");
    expect(toQuarter("2026-Q4")).toBe("2026-Q4");
    expect(() => toQuarter("x")).toThrow();
  });
});

describe("rollForward = anchor x index_now / index_at_anchor", () => {
  const index = { "2026-Q1": 100, "2026-Q2": 102, "2026-Q3": 105 };
  it("moves the anchor to the latest index quarter", () => {
    const r = rollForward(400_000, "2026-04", index);
    expect(r.rolled).toBe(true);
    expect(r.value).toBe(Math.round((400_000 * 105) / 102));
    expect(r.fromQuarter).toBe("2026-Q2");
    expect(r.toQuarter).toBe("2026-Q3");
  });
  it("keeps the anchor when it is as recent as the index", () => {
    expect(rollForward(400_000, "2026-09", index)).toMatchObject({ value: 400_000, rolled: false, factor: 1 });
  });
  it("keeps the anchor when the index is older or has no value at the anchor quarter", () => {
    expect(rollForward(1000, "2027-01", index).rolled).toBe(false);
    expect(rollForward(1000, "2025-Q4", index).rolled).toBe(false);
    expect(rollForward(1000, "2026-Q1", {}).rolled).toBe(false);
  });
});

describe("priceToIncomeHistory", () => {
  it("scales the OECD price-to-income index so the latest point equals today's ratio", () => {
    const pts = priceToIncomeHistory(8, { 1990: 50, 2000: 60, 2015: 100, 2025: 125 });
    expect(pts.at(-1)).toEqual({ year: 2025, priceToIncome: 8 });
    expect(pts.find((p) => p.year === 2015)?.priceToIncome).toBe(6.4);
    expect(pts.find((p) => p.year === 1990)?.priceToIncome).toBe(3.2);
  });
  it("returns nothing without data or a ratio", () => {
    expect(priceToIncomeHistory(8, {})).toEqual([]);
    expect(priceToIncomeHistory(0, { 2025: 1 })).toEqual([]);
  });
});

describe("rollForward annual and multi-year anchors", () => {
  const idx = { "2024-Q1": 100, "2024-Q2": 100, "2024-Q3": 100, "2024-Q4": 100, "2025-Q1": 110 };
  it("anchors an annual figure on the mean of that year's quarters", () => {
    const r = rollForward(1000, "2024", idx);
    expect(r.rolled).toBe(true);
    expect(r.value).toBe(1100);
  });
  it("does not roll an annual anchor when the year is incomplete", () => {
    expect(rollForward(1000, "2025", idx).rolled).toBe(false);
  });
  it("never rolls a multi-year aggregate", () => {
    const r = rollForward(3030, "2021-2025", idx);
    expect(r).toMatchObject({ value: 3030, rolled: false });
  });
});
