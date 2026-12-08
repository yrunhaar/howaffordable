import { describe, expect, it } from "vitest";
import { lastFred, level, parseCsv } from "../fetch/helpers";
import { SPECS } from "../schemas";
import { validateRows } from "@family/data";

const enc = (s: string) => new TextEncoder().encode(s);

describe("parseCsv", () => {
  it("handles quotes, commas in fields and CRLF", () => {
    const rows = parseCsv('a,b\r\n"x, y",2\r\n"he said ""hi""",3\r\n');
    expect(rows).toEqual([{ a: "x, y", b: "2" }, { a: 'he said "hi"', b: "3" }]);
  });
});

describe("lastFred", () => {
  it("skips missing observations", () => {
    expect(lastFred(enc("observation_date,X\n2026-01-01,5\n2026-04-01,.\n"))).toEqual({ date: "2026-01-01", value: 5 });
  });
  it("throws without data", () => {
    expect(() => lastFred(enc("d,X\n2026-01-01,.\n"))).toThrow();
  });
});

describe("level rows and validation", () => {
  it("builds a price_level row with the period as tag", () => {
    expect(level("IE", "2026-09", 415000.4, "EUR")).toEqual({ geo: "IE", year: 2026, metric: "price_level", value: 415000, unit: "EUR", tag: "2026-09" });
  });
  it("fails a level outside its bounds", () => {
    const v = validateRows([level("US", "2026-07-01", 10, "USD")], { ...SPECS["lvl-us"]!, vintage: "x" });
    expect(v.outcome).toBe("fail");
  });
  it("passes a plausible level", () => {
    expect(validateRows([level("US", "2026-07-01", 393300, "USD")], { ...SPECS["lvl-us"]!, vintage: "x" }).outcome).toBe("pass");
  });
});
