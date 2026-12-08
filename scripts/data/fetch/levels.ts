import { defineFetcher, type Fetcher, type FetchContext, type Row } from "@family/data";
import { decodeJson, lastFred, level, parseCsv, toQuarter } from "./helpers";

type LevelParse = (raw: Uint8Array, ctx: FetchContext) => Row[] | Promise<Row[]>;

function levelFetcher(
  id: string, sourceUrl: string, licence: string, url: (ctx: FetchContext) => string, parse: LevelParse, init?: RequestInit,
): Fetcher {
  return defineFetcher({
    id, sourceId: id, sourceUrl, licence, fetcherVersion: 1,
    async fetch(ctx) {
      const raw = await ctx.get(url(ctx), init);
      const rows = await parse(raw, ctx);
      if (rows.length === 0) throw new Error(`${id}: no rows`);
      return { raw, rows, vintage: rows[0]!.tag ?? "latest" };
    },
  });
}

const fred = (id: string) => `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${id}`;

export const lvlUs = levelFetcher("lvl-us", "https://fred.stlouisfed.org/series/MSPUS", "Public domain (US Census Bureau / HUD)",
  () => fred("MSPUS"), (raw) => { const o = lastFred(raw); return [level("US", o.date, o.value, "USD")]; });

/** HM Land Registry UK HPI: step back from the current month until the topic is populated. */
export const lvlGb = defineFetcher({
  id: "lvl-gb", sourceId: "lvl-gb", sourceUrl: "https://landregistry.data.gov.uk/app/ukhpi", licence: "Open Government Licence v3.0", fetcherVersion: 1,
  async fetch(ctx) {
    const d = new Date(ctx.now);
    for (let back = 0; back < 6; back++) {
      const ym = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
      try {
        const raw = await ctx.get(`https://landregistry.data.gov.uk/data/ukhpi/region/united-kingdom/month/${ym}.json`);
        const t = decodeJson<{ result?: { primaryTopic?: { refMonth?: string; averagePrice?: number } } }>(raw).result?.primaryTopic;
        if (t?.averagePrice && t.refMonth) return { raw, rows: [level("GB", t.refMonth, t.averagePrice, "GBP")], vintage: t.refMonth };
      } catch { /* not published yet */ }
      d.setUTCMonth(d.getUTCMonth() - 1);
    }
    throw new Error("lvl-gb: no month published in the last 6");
  },
});

interface JsonStat2 { id: string[]; size: number[]; value: (number | null)[]; dimension: Record<string, { category: { index: string[] | Record<string, number> } }> }
const pos = (d: JsonStat2, dim: string, code: string): number => {
  const idx = d.dimension[dim]!.category.index;
  const p = Array.isArray(idx) ? idx.indexOf(code) : idx[code];
  if (p === undefined || p < 0) throw new Error(`CSO: ${code} not in ${dim}`);
  return p;
};

/** CSO HPM04: median price of market-based household purchases, State, all buyers, all dwellings. */
export const lvlIe = levelFetcher("lvl-ie", "https://data.cso.ie/table/HPM04", "CC BY 4.0",
  () => "https://ws.cso.ie/public/api.restful/PxStat.Data.Cube_API.ReadDataset/HPM04/JSON-stat/2.0/en",
  (raw) => {
    const d = decodeJson<JsonStat2>(raw);
    const months = Array.isArray(d.dimension["TLIST(M1)"]!.category.index) ? d.dimension["TLIST(M1)"]!.category.index as string[] : Object.keys(d.dimension["TLIST(M1)"]!.category.index);
    const flat = (sel: number[]) => sel.reduce((a, x, n) => a * d.size[n]! + x, 0);
    for (let m = months.length - 1; m >= 0; m--) {
      const v = d.value[flat([pos(d, "STATISTIC", "HPM04C04"), m, pos(d, "C03346V04033", "-"), 0, pos(d, "C03341V04028", "01"), 0])];
      if (typeof v === "number" && v > 0) {
        const period = `${months[m]!.slice(0, 4)}-${months[m]!.slice(4, 6)}`;
        return [level("IE", period, v, "EUR")];
      }
    }
    return [];
  });

export const lvlNl = levelFetcher("lvl-nl", "https://opendata.cbs.nl/#/CBS/nl/dataset/85773NED/table", "CC BY 4.0",
  () => "https://opendata.cbs.nl/ODataApi/odata/85773NED/TypedDataSet?$filter=RegioS%20eq%20'NL01%20%20'%20and%20Perioden%20ge%20'2025MM01'&$select=Perioden,GemiddeldeVerkoopprijs_7",
  (raw) => {
    const r = decodeJson<{ value: { Perioden: string; GemiddeldeVerkoopprijs_7: number | null }[] }>(raw).value.filter((x) => x.GemiddeldeVerkoopprijs_7).at(-1);
    return r ? [level("NL", `${r.Perioden.slice(0, 4)}-${r.Perioden.slice(6, 8)}`, r.GemiddeldeVerkoopprijs_7!, "EUR")] : [];
  });

/** SCB BO0501B: single-family houses ("småhus"), average purchase price in 1,000 SEK. */
export const lvlSe = levelFetcher("lvl-se", "https://www.statistikdatabasen.scb.se/pxweb/en/ssd/START__BO__BO0501__BO0501B/SmahusT1M/", "CC0 (SCB open data)",
  () => "https://api.scb.se/OV0104/v1/doris/en/ssd/BO/BO0501/BO0501B/SmahusT1M",
  (raw) => {
    const rec = parseCsv(raw)[0];
    if (!rec) return [];
    const key = Object.keys(rec).find((k) => k.startsWith("Purchase price, average in 1 000 SEK"));
    const period = /(\d{4})M(\d{2})/.exec(key ?? "");
    return key && period ? [level("SE", `${period[1]}-${period[2]}`, Number(rec[key]) * 1000, "SEK")] : [];
  },
  { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
    query: [{ code: "Region", selection: { filter: "item", values: ["00"] } }, { code: "Tid", selection: { filter: "top", values: ["1"] } }],
    response: { format: "csv" } }) });

/** ABS Residential Dwellings: mean price of residential dwellings (stock), Australia. */
export const lvlAu = levelFetcher("lvl-au", "https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/total-value-dwellings", "CC BY 4.0",
  () => "https://data.api.abs.gov.au/rest/data/ABS,RES_DWELL_ST,1.0.0/all?lastNObservations=1&format=csv",
  (raw) => {
    const r = parseCsv(raw).find((x) => x.MEASURE === "5" && x.REGION === "AUS");
    return r ? [level("AU", r.TIME_PERIOD!, Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT), "AUD")] : [];
  });

/** Statbel via BeStat: median price of houses with 2-3 fronts (the most common type), Belgium. */
export const lvlBe = levelFetcher("lvl-be", "https://bestat.statbel.fgov.be/bestat/", "CC BY 4.0 (Statbel open data)",
  () => "https://bestat.statbel.fgov.be/bestat/api/views/ebb1c75a-bad0-4794-b5da-698c5c950103/result/JSON",
  (raw) => {
    type Fact = { Gewest: string | null; Jaar: string; Kwartaal: string; Mediaanprijs: number | null; Gebouwtype: string };
    const facts = decodeJson<{ facts: Fact[] }>(raw).facts.filter((f) => f.Gewest === null && f.Mediaanprijs && /2 of 3 gevels/.test(f.Gebouwtype));
    const rank = (f: Fact) => Number(f.Jaar) * 10 + Number(/^(\d)/.exec(f.Kwartaal)?.[1] ?? 0);
    const last = [...facts].sort((a, b) => rank(a) - rank(b)).at(-1);
    return last ? [level("BE", toQuarter(`${last.Jaar}-Q${/^(\d)/.exec(last.Kwartaal)?.[1] ?? 1}`), last.Mediaanprijs!, "EUR")] : [];
  });

export const LEVEL_FETCHERS: readonly Fetcher[] = [lvlUs, lvlGb, lvlIe, lvlNl, lvlSe, lvlAu, lvlBe];
