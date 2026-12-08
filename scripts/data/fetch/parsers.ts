/** Pure parsers for the pass-2 sources (no network). Each returns Rows or throws on shape drift. */
import type { Row } from "@family/data";
import { decodeJson, parseCsv } from "./helpers";

const text = (raw: Uint8Array): string => new TextDecoder().decode(raw);
const num = (s: string | undefined): number => Number((s ?? "").replace(/\s/g, ""));
const perM2 = (geo: string, year: number, value: number, unit: string, tag: string): Row =>
  ({ geo, year, metric: "price_per_m2", value: Math.round(value), unit, tag });

/** Statistics Finland 15iq: last row = latest month, 4th column = EUR/m2 (provisional months end in "*"). */
export function parseFiPerM2(raw: Uint8Array): Row[] {
  const last = parseCsv(text(raw).replace(/^﻿/, "")).at(-1);
  if (!last) return [];
  const vals = Object.values(last);
  const period = /^(\d{4})M(\d{2})/.exec(vals[0] ?? "");
  const v = num(vals[3]);
  if (!period || !Number.isFinite(v) || v <= 0) return [];
  return [perM2("FI", Number(period[1]), v, "EUR/m2", `${period[1]}-${period[2]}`)];
}

const QUARTER = /^(\d)(?:st|nd|rd|th) Quarter (\d{4})$/;
/** INE Portugal 0012240: median EUR/m2 of family housing sales to households, national, latest quarter. */
export function parsePtPerM2(raw: Uint8Array): Row[] {
  const dados = decodeJson<{ Dados: Record<string, { geocod: string; dim_3_t: string; valor: string }[]> }[]>(raw)[0]?.Dados ?? {};
  const keys = Object.keys(dados).flatMap((k) => { const m = QUARTER.exec(k); return m ? [{ k, y: Number(m[2]), q: Number(m[1]) }] : []; });
  keys.sort((a, b) => a.y * 4 + a.q - (b.y * 4 + b.q));
  for (const { k, y, q } of keys.reverse()) {
    const hit = dados[k]!.find((r) => r.geocod === "PT" && r.dim_3_t === "Households");
    const v = num(hit?.valor);
    if (hit && Number.isFinite(v) && v > 0) return [perM2("PT", y, v, "EUR/m2", `${y}-Q${q}`)];
  }
  return [];
}

/** SSB 06035 (annual): NOK/m2 by dwelling type, combined as the sales-weighted mean across the three types. */
export function parseNoPerM2(raw: Uint8Array): Row[] {
  const recs = parseCsv(text(raw));
  const head = Object.keys(recs[0] ?? {});
  const year = /(\d{4})\s*$/.exec(head[2] ?? "")?.[1];
  const pairs = recs.map((r) => { const v = Object.values(r); return { p: num(v[2]), n: num(v[3]) }; }).filter((x) => x.p > 0 && x.n > 0);
  if (!year || pairs.length === 0) return [];
  const n = pairs.reduce((s, x) => s + x.n, 0);
  return [perM2("NO", Number(year), pairs.reduce((s, x) => s + x.p * x.n, 0) / n, "NOK/m2", year)];
}

/** DVF aggregates (Etalab): sales-weighted mean of the departement medians, apartments + houses, EUR/m2. */
export function parseFrPerM2(raw: Uint8Array, period: string): Row[] {
  const recs = parseCsv(raw).filter((r) => r.echelle_geo === "departement");
  let n = 0;
  let sum = 0;
  for (const r of recs) {
    const nb = num(r.nb_ventes_whole_apt_maison);
    const med = num(r.med_prix_m2_whole_apt_maison);
    if (nb > 0 && med > 0) { n += nb; sum += nb * med; }
  }
  return n > 0 ? [perM2("FR", Number(period.slice(-4)), sum / n, "EUR/m2", period)] : [];
}

/** Statistics Denmark EJ131 (semicolon CSV): average price of one-family houses, DKK 1000 -> DKK. */
export function parseDkLevel(raw: Uint8Array): Row[] {
  const lines = text(raw).replace(/^﻿/, "").trim().split(/\r?\n/).slice(1).map((l) => l.split(";"));
  const last = lines.filter((c) => /One-family/i.test(c[1] ?? "") && num(c[4]) > 0).at(-1);
  const m = /^(\d{4})M(\d{2})$/.exec(last?.[3] ?? "");
  return last && m ? [{ geo: "DK", year: Number(m[1]), metric: "price_level", value: Math.round(num(last[4]) * 1000), unit: "DKK", tag: `${m[1]}-${m[2]}` }] : [];
}

const rateRow = (geo: string, period: string, value: number): Row =>
  ({ geo, year: Number(period.slice(0, 4)), metric: "mortgage_rate", value, unit: "percent", tag: period });

/** PxWeb CSV whose last column header ends in the period ("... 2026M10") and holds the percent. */
function lastColumnRate(raw: Uint8Array, geo: string): Row[] {
  const recs = parseCsv(text(raw));
  const rec = recs.at(-1);
  const key = Object.keys(recs[0] ?? {}).at(-1) ?? "";
  const m = /(\d{4})M(\d{2})\s*$/.exec(key);
  const v = num(rec?.[key]);
  return m && Number.isFinite(v) && v > 0 ? [rateRow(geo, `${m[1]}-${m[2]}`, v)] : [];
}
/** SCB RantaT04N: households, new and renegotiated agreements, all rate fixations. */
export const parseSeRate = (raw: Uint8Array): Row[] => lastColumnRate(raw, "SE");
/** SSB 10738 requested with top=1: households, dwelling-secured repayment loans, new business. */
export const parseNoRate = (raw: Uint8Array): Row[] => lastColumnRate(raw, "NO");

/** Danmarks Nationalbank DNRNURI (semicolon CSV): households, new mortgage-bank loans, annualised agreed rate. */
export function parseDkRate(raw: Uint8Array): Row[] {
  const last = text(raw).replace(/^﻿/, "").trim().split(/\r?\n/).slice(1).map((l) => l.split(";")).at(-1);
  const m = /^(\d{4})M(\d{2})$/.exec(last?.[6] ?? "");
  const v = num(last?.[7]);
  return m && v > 0 ? [rateRow("DK", `${m[1]}-${m[2]}`, v)] : [];
}

/** RBA F6 CSV: series FLRHOFTA (owner-occupier, new loans funded in the month, all loans, all institutions). */
export function parseAuRate(raw: Uint8Array, seriesId = "FLRHOFTA"): Row[] {
  const lines = text(raw).replace(/^﻿/, "").split(/\r?\n/).map((l) => l.split(","));
  const col = lines.find((c) => c[0] === "Series ID")?.indexOf(seriesId) ?? -1;
  if (col < 1) throw new Error(`RBA F6: series ${seriesId} not found`);
  for (let i = lines.length - 1; i >= 0; i--) {
    const d = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(lines[i]![0] ?? "");
    const v = num(lines[i]![col]);
    if (d && lines[i]![col] && Number.isFinite(v)) return [rateRow("AU", `${d[3]}-${d[2]}`, v)];
  }
  return [];
}

/** Eurostat ilc_di03 with unit=NAC (national currency): latest median equivalised income per person. */
export function parseEurostatNac(raw: Uint8Array, currencies: Readonly<Record<string, string>>): Row[] {
  const d = decodeJson<{ value: Record<string, number>; dimension: Record<string, { category: { index: Record<string, number> } }> }>(raw);
  const times = Object.keys(d.dimension.time!.category.index);
  const year = Number(times.at(-1));
  const rows: Row[] = [];
  for (const [geo, gi] of Object.entries(d.dimension.geo!.category.index)) {
    const v = d.value[String(gi * times.length + times.length - 1)];
    const cur = currencies[geo];
    if (cur && typeof v === "number") rows.push({ geo, year, metric: "income_median_eq", value: v, unit: `${cur}/year`, tag: String(year) });
  }
  return rows;
}

/**
 * ABS Wage Price Index (total hourly rates of pay excluding bonuses, all sectors and industries,
 * original series, quarterly SDMX CSV) -> annual mean index per calendar year. Only years with all four quarters.
 */
export function parseAuWpi(raw: Uint8Array): Row[] {
  const lines = text(raw).split(/\r?\n/).map((l) => l.split(","));
  const head = lines[0] ?? [];
  const t = head.indexOf("TIME_PERIOD");
  const v = head.indexOf("OBS_VALUE");
  if (t < 0 || v < 0) throw new Error("ABS WPI: unexpected columns");
  const byYear = new Map<number, number[]>();
  for (const c of lines.slice(1)) {
    const m = /^(\d{4})-Q[1-4]$/.exec(c[t] ?? "");
    const value = num(c[v]);
    if (m && Number.isFinite(value)) byYear.set(Number(m[1]), [...(byYear.get(Number(m[1])) ?? []), value]);
  }
  return [...byYear].filter(([, q]) => q.length === 4).sort(([a], [b]) => a - b).map(([year, q]) => ({
    geo: "AU", year, metric: "wage_index", value: Math.round((q.reduce((s, x) => s + x, 0) / 4) * 100) / 100, unit: "index", tag: String(year),
  }));
}
