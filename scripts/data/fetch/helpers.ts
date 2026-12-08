import { decodeJson, type Row } from "@family/data";

const text = (raw: Uint8Array): string => new TextDecoder().decode(raw);

/** Minimal RFC-4180 CSV reader (quoted fields, doubled quotes). */
export function parseCsv(raw: Uint8Array | string): Record<string, string>[] {
  const src = typeof raw === "string" ? raw : text(raw);
  const rows: string[][] = [];
  let cur: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { cur.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++;
      cur.push(field); field = "";
      if (cur.length > 1 || cur[0] !== "") rows.push(cur);
      cur = [];
    } else field += ch;
  }
  if (field !== "" || cur.length) { cur.push(field); rows.push(cur); }
  const [head, ...body] = rows;
  if (!head) return [];
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), r[i] ?? ""])));
}

/** FRED keyless CSV: last numeric observation (skips "."). */
export function lastFred(raw: Uint8Array): { date: string; value: number } {
  const lines = text(raw).trim().split("\n").slice(1);
  for (let i = lines.length - 1; i >= 0; i--) {
    const [date, v] = lines[i]!.split(",");
    const value = Number(v);
    if (date && v && v !== "." && Number.isFinite(value)) return { date, value };
  }
  throw new Error("FRED: no numeric observation");
}

export const yearOf = (period: string): number => Number(period.slice(0, 4));

/** "2026-08" | "2026-07-01" | "2026-Q3" | "2026M08" -> "2026-Q3". */
export { toQuarter } from "@/lib/rollforward";

export const level = (geo: string, period: string, value: number, unit: string): Row => ({
  geo, year: yearOf(period), metric: "price_level", value: Math.round(value), unit, tag: period,
});

export { decodeJson };

/** GET with retries on 5xx (OECD/ECB SDMX gateways are flaky). */
export async function getRetry(get: (u: string, i?: RequestInit) => Promise<Uint8Array>, url: string, tries = 4): Promise<Uint8Array> {
  for (let attempt = 1; ; attempt++) {
    try { return await get(url); } catch (e) {
      if (attempt >= tries || !/HTTP 5\d\d/.test((e as Error).message)) throw e;
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
}
