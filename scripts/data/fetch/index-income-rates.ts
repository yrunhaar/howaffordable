import { defineFetcher, type Fetcher, type Row } from "@family/data";
import { decodeJson, getRetry, lastFred, parseCsv, yearOf } from "./helpers";

const ISO3: Readonly<Record<string, string>> = {
  USA: "US", GBR: "GB", IRL: "IE", NLD: "NL", FIN: "FI", DNK: "DK", AUS: "AU", SWE: "SE", FRA: "FR", BEL: "BE", PRT: "PT", NOR: "NO", LUX: "LU",
};

/** OECD analytical house prices: nominal HPI and price-to-income index (2015=100), annual + quarterly from 2015. */
export const idxOecdHpi = defineFetcher({
  id: "idx-oecd-hpi", sourceId: "idx-oecd-hpi", sourceUrl: "https://data-explorer.oecd.org/", licence: "CC BY 4.0", fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://sdmx.oecd.org/public/rest/data/OECD.ECO.MPD,DSD_AN_HOUSE_PRICES@DF_HOUSE_PRICES,1.0/all?startPeriod=1990&format=csvfile");
    const rows: Row[] = [];
    for (const r of parseCsv(raw)) {
      const geo = ISO3[r.REF_AREA ?? ""];
      const base = r.MEASURE === "HPI" ? "hpi" : r.MEASURE === "HPI_YDH" ? "hpi_ydh" : null;
      const qn = /Q([1-4])$/.exec(r.TIME_PERIOD ?? "")?.[1];
      const metric = base && (r.FREQ === "A" ? base : qn ? `${base}_q${qn}` : null);
      const value = Number(r.OBS_VALUE);
      if (!geo || !metric || !Number.isFinite(value) || value <= 0) continue;
      const period = r.TIME_PERIOD ?? "";
      if (r.FREQ === "A") rows.push({ geo, year: Number(period), metric, value, unit: "index 2015=100", tag: period });
      else if (r.FREQ === "Q" && yearOf(period) >= 2015) rows.push({ geo, year: yearOf(period), metric, value, unit: "index 2015=100", tag: period });
    }
    return { raw, rows, vintage: `y${Math.max(...rows.map((r) => r.year))}` };
  },
});

const EUROSTAT_GEO: Readonly<Record<string, string>> = { IE: "IE", NL: "NL", FI: "FI", SE: "SE", FR: "FR", BE: "BE", PT: "PT", NO: "NO", LU: "LU" };

/** Eurostat ilc_di03: median equivalised net income per person, EUR (latest year). */
export const incEurostat = defineFetcher({
  id: "inc-eurostat-ilc", sourceId: "inc-eurostat-ilc", sourceUrl: "https://ec.europa.eu/eurostat/databrowser/view/ilc_di03", licence: "CC BY 4.0", fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_di03?format=JSON&lastTimePeriod=1&age=TOTAL&sex=T&unit=EUR&statinfo=MED_EI");
    const d = decodeJson<{ value: Record<string, number>; dimension: Record<string, { category: { index: Record<string, number> } }> }>(raw);
    const times = Object.keys(d.dimension.time!.category.index);
    const year = Number(times.at(-1));
    const rows: Row[] = [];
    for (const [geo, gi] of Object.entries(d.dimension.geo!.category.index)) {
      const iso = EUROSTAT_GEO[geo];
      const v = d.value[String(gi * times.length + times.length - 1)];
      if (iso && typeof v === "number") rows.push({ geo: iso, year, metric: "income_median_eq", value: v, unit: "EUR/year", tag: String(year) });
    }
    return { raw, rows, vintage: `y${year}` };
  },
});

export const incUsFred = defineFetcher({
  id: "inc-us-fred", sourceId: "inc-us-fred", sourceUrl: "https://fred.stlouisfed.org/series/MEHOINUSA672N", licence: "Public domain (US Census Bureau)", fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://fred.stlouisfed.org/graph/fredgraph.csv?id=MEHOINUSA672N");
    const o = lastFred(raw);
    return { raw, rows: [{ geo: "US", year: yearOf(o.date), metric: "income_median_household", value: o.value, unit: "USD/year (CPI-U-RS-adjusted dollars, as published by FRED)", tag: String(yearOf(o.date)) }], vintage: `y${yearOf(o.date)}` };
  },
});

export const rateUs = defineFetcher({
  id: "rate-us", sourceId: "rate-us", sourceUrl: "https://fred.stlouisfed.org/series/MORTGAGE30US", licence: "Freddie Mac PMMS via FRED; cite source", fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://fred.stlouisfed.org/graph/fredgraph.csv?id=MORTGAGE30US");
    const o = lastFred(raw);
    return { raw, rows: [{ geo: "US", year: yearOf(o.date), metric: "mortgage_rate", value: o.value, unit: "percent", tag: o.date }], vintage: o.date };
  },
});

const IDD_AREAS: Readonly<Record<string, string>> = { GBR: "GB", AUS: "AU" };

/** OECD IDD: median disposable income per equivalised household member, national currency, latest year per country. */
export const incOecdIdd = defineFetcher({
  id: "inc-oecd-idd", sourceId: "inc-oecd-idd", sourceUrl: "https://data-explorer.oecd.org/", licence: "CC BY 4.0", fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await getRetry(ctx.get, "https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WISE_IDD@DF_IDD,1.0/all?startPeriod=2015&format=csvfile");
    const best = new Map<string, Row>();
    for (const r of parseCsv(raw)) {
      const geo = IDD_AREAS[r.REF_AREA ?? ""];
      if (r.MEASURE !== "INC_DISP" || r.STATISTICAL_OPERATION !== "MEDIAN" || r.UNIT_MEASURE !== "XDC_HH_EQ" || r.DEFINITION !== "D_CUR" || r.METHODOLOGY !== "METH2012") continue;
      const value = Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT || 0);
      if (!geo || !Number.isFinite(value) || value <= 0) continue;
      const year = Number(r.TIME_PERIOD);
      if (year > (best.get(geo)?.year ?? 0)) best.set(geo, { geo, year, metric: "income_median_eq", value, unit: "LCU/year", tag: String(year) });
    }
    const rows = [...best.values()];
    return { raw, rows, vintage: `y${Math.max(...rows.map((r) => r.year))}` };
  },
});

const ECB_GEOS = ["BE", "FI", "FR", "IE", "NL", "PT", "LU"] as const;
export const rateEcb = defineFetcher({
  id: "rate-ecb", sourceId: "rate-ecb", sourceUrl: "https://data.ecb.europa.eu/data/datasets/MIR", licence: "ECB reuse policy (source named)", fetcherVersion: 1,
  async fetch(ctx) {
    const url = `https://data-api.ecb.europa.eu/service/data/MIR/M.${ECB_GEOS.join("+")}.B.A2C.AM.R.A.2250.EUR.N?lastNObservations=1&format=csvdata`;
    const raw = await getRetry(ctx.get, url);
    const rows: Row[] = parseCsv(raw)
      .filter((r) => (ECB_GEOS as readonly string[]).includes(r.REF_AREA ?? "") && Number.isFinite(Number(r.OBS_VALUE)))
      .map((r) => ({ geo: r.REF_AREA!, year: yearOf(r.TIME_PERIOD!), metric: "mortgage_rate", value: Number(r.OBS_VALUE), unit: "percent", tag: r.TIME_PERIOD! }));
    return { raw, rows, vintage: rows[0]?.tag ?? "latest" };
  },
});

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const rateGb = defineFetcher({
  id: "rate-gb", sourceId: "rate-gb", sourceUrl: "https://www.bankofengland.co.uk/boeapps/database/", licence: "Bank of England statistical database, attribution", fetcherVersion: 1,
  async fetch(ctx) {
    const from = `01/Jan/${ctx.now.getUTCFullYear() - 1}`;
    const raw = await ctx.get(`https://www.bankofengland.co.uk/boeapps/iadb/fromshowcolumns.asp?csv.x=yes&Datefrom=${from}&Dateto=now&SeriesCodes=IUMBV34&CSVF=TN&UsingCodes=Y`);
    const last = parseCsv(raw).filter((r) => r.IUMBV34).at(-1);
    const m = /^(\d+) (\w{3}) (\d{4})$/.exec(last?.DATE ?? "");
    if (!last || !m) throw new Error("rate-gb: no rows");
    const period = `${m[3]}-${String(MONTHS.indexOf(m[2]!) + 1).padStart(2, "0")}`;
    return { raw, rows: [{ geo: "GB", year: Number(m[3]), metric: "mortgage_rate", value: Number(last.IUMBV34), unit: "percent", tag: period }], vintage: period };
  },
});

export const OTHER_FETCHERS: readonly Fetcher[] = [idxOecdHpi, incEurostat, incOecdIdd, incUsFred, rateUs, rateEcb, rateGb];
