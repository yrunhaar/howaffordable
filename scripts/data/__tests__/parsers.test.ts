import { describe, expect, it } from "vitest";
import {
  parseAuRate, parseAuWpi, parseDkLevel, parseDkRate, parseEurostatNac, parseFiPerM2, parseFrPerM2, parseNoPerM2, parseNoRate, parsePtPerM2, parseSeRate,
} from "../fetch/parsers";

const enc = (s: string) => new TextEncoder().encode(s);

describe("price per m2 parsers", () => {
  it("FI: last month, strips provisional marker", () => {
    const rows = parseFiPerM2(enc('﻿"Month","Region","Building type","Avg"\n"2026M09*","WHOLE COUNTRY","Building types total",2540\n"2026M10*","WHOLE COUNTRY","Building types total",2491\n'));
    expect(rows).toEqual([{ geo: "FI", year: 2026, metric: "price_per_m2", value: 2491, unit: "EUR/m2", tag: "2026-10" }]);
  });
  it("PT: latest quarter, national, households", () => {
    const j = JSON.stringify([{ Dados: {
      "1st Quarter 2026": [{ geocod: "PT", dim_3_t: "Households", valor: "2364" }],
      "2nd Quarter 2026": [{ geocod: "1", dim_3_t: "Households", valor: "2500" }, { geocod: "PT", dim_3_t: "Other institutional sectors", valor: "2096" }, { geocod: "PT", dim_3_t: "Households", valor: "2493" }],
    } }]);
    expect(parsePtPerM2(enc(j))[0]).toMatchObject({ geo: "PT", value: 2493, tag: "2026-Q2" });
  });
  it("NO: sales-weighted mean across dwelling types", () => {
    const csv = '"region","type","Price 2024","Sales 2024"\n"0 All","A",1000,1\n"0 All","B",2000,3\n';
    expect(parseNoPerM2(enc(csv))[0]).toMatchObject({ value: 1750, tag: "2024", unit: "NOK/m2" });
  });
  it("FR: sales-weighted mean of departement medians only", () => {
    const csv = "code_geo,echelle_geo,nb_ventes_whole_apt_maison,med_prix_m2_whole_apt_maison\n01,departement,100,2000\n02,departement,300,3000\n01001,commune,50,9999\n";
    expect(parseFrPerM2(enc(csv), "2021-2025")[0]).toMatchObject({ geo: "FR", value: 2750, tag: "2021-2025", year: 2025 });
  });
  it("returns nothing on empty input", () => {
    expect(parseFrPerM2(enc("echelle_geo,x\n"), "2021-2025")).toEqual([]);
  });
});

describe("DK parsers", () => {
  it("level: one-family houses, DKK 1000 to DKK", () => {
    const csv = "REGION;EJENDOMSKATE;BNØGLE;TID;INDHOLD\nAll;One-family houses;Avg;2025M08;3070\nAll;One-family houses;Avg;2025M09;3080\nAll;Owner-occupied flats, total;Avg;2025M09;3836\n";
    expect(parseDkLevel(enc(csv))[0]).toMatchObject({ value: 3_080_000, tag: "2025-09" });
  });
  it("rate: last month", () => {
    const csv = "DATA;INDSEK;VALUTA;LØBETID1;RENTFIX;LAANSTR;TID;INDHOLD\na;b;c;d;e;f;2026M09;4.060\na;b;c;d;e;f;2026M10;4.224\n";
    expect(parseDkRate(enc(csv))[0]).toMatchObject({ geo: "DK", value: 4.224, tag: "2026-10" });
  });
});

describe("rate parsers", () => {
  it("SE and NO read the period from the last column header", () => {
    expect(parseSeRate(enc('"a","b","c","d","Percent 2026M10"\n"x","y","z","w",2.9141\n'))[0]).toMatchObject({ geo: "SE", value: 2.9141, tag: "2026-10" });
    expect(parseNoRate(enc('"t","s","f","Rates 2026M09","Rates 2026M10"\n"R","H","T",5.30,5.39\n'))[0]).toMatchObject({ geo: "NO", value: 5.39 });
  });
  it("AU: picks the named F6 series and the latest dated row", () => {
    const csv = "F6 - HOUSING\nTitle,a,b\nSeries ID,FLRHOOTL,FLRHOFTA\n\n30/09/2026,6.1,6.4\n31/10/2026,6.2,6.5\n,,\n";
    expect(parseAuRate(enc(csv))[0]).toMatchObject({ geo: "AU", value: 6.5, tag: "2026-10" });
    expect(() => parseAuRate(enc(csv), "NOPE")).toThrow();
  });
});

describe("parseEurostatNac", () => {
  it("maps geo to national-currency rows and skips others", () => {
    const j = JSON.stringify({ value: { "0": 269953, "1": 326671, "2": 5 }, dimension: { time: { category: { index: { "2025": 0 } } }, geo: { category: { index: { DK: 0, SE: 1, XX: 2 } } } } });
    const rows = parseEurostatNac(enc(j), { DK: "DKK", SE: "SEK" });
    expect(rows.map((r) => [r.geo, r.value, r.unit])).toEqual([["DK", 269953, "DKK/year"], ["SE", 326671, "SEK/year"]]);
  });
});

describe("parseAuWpi", () => {
  const csv = (rows: readonly (readonly [string, number])[]) =>
    new TextEncoder().encode(["DATAFLOW,TIME_PERIOD,OBS_VALUE", ...rows.map(([t, v]) => `ABS:WPI(1.2.0),${t},${v}`)].join("\n"));
  it("averages complete years only", () => {
    const rows = parseAuWpi(csv([["2023-Q1", 100], ["2023-Q2", 102], ["2023-Q3", 104], ["2023-Q4", 106], ["2024-Q1", 108]]));
    expect(rows).toEqual([{ geo: "AU", year: 2023, metric: "wage_index", value: 103, unit: "index", tag: "2023" }]);
  });
  it("rejects unexpected columns", () => {
    expect(() => parseAuWpi(new TextEncoder().encode("A,B\n1,2"))).toThrow();
  });
});
