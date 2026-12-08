import { defineFetcher, type Fetcher, type FetchContext, type Row } from "@family/data";
import { getRetry } from "./helpers";
import {
  parseAuRate, parseAuWpi, parseDkLevel, parseDkRate, parseEurostatNac, parseFiPerM2, parseFrPerM2, parseNoPerM2, parseNoRate, parsePtPerM2, parseSeRate,
} from "./parsers";

const json = { "Content-Type": "application/json" };
const post = (body: unknown): RequestInit => ({ method: "POST", headers: json, body: JSON.stringify(body) });
const item = (code: string, ...values: string[]) => ({ code, selection: { filter: "item", values } });
const top = (code: string, n: number) => ({ code, selection: { filter: "top", values: [String(n)] } });
const csv = { response: { format: "csv" } };

function simple(
  id: string, sourceUrl: string, licence: string, url: string, parse: (raw: Uint8Array, ctx: FetchContext) => Row[], init?: RequestInit, retry = false,
): Fetcher {
  return defineFetcher({
    id, sourceId: id, sourceUrl, licence, fetcherVersion: 1,
    async fetch(ctx) {
      const raw = retry ? await getRetry(ctx.get, url) : await ctx.get(url, init);
      const rows = parse(raw, ctx);
      if (rows.length === 0) throw new Error(`${id}: no rows`);
      return { raw, rows, vintage: rows[0]!.tag ?? "latest" };
    },
  });
}

export const lvlFi = simple("lvl-fi", "https://pxdata.stat.fi/PxWeb/api/v1/en/StatFin/ashi/15iq.px", "CC BY 4.0 (Statistics Finland)",
  "https://pxdata.stat.fi/PxWeb/api/v1/en/StatFin/ashi/15iq.px", (r) => parseFiPerM2(r),
  post({ query: [item("alue_43_20260625", "SSS"), item("talotyyppi_5_20111209", "0"), item("contentscode", "ashivm_keskineliohinta"), top("timeperiod_m", 1)], ...csv }));

export const lvlPt = simple("lvl-pt", "https://www.ine.pt/xportal/xmain?xpid=INE&xpgid=ine_indicadores&indOcorrCod=0012240", "INE Portugal (source named)",
  "https://www.ine.pt/ine/json_indicador/pindica.jsp?op=2&varcd=0012240&Dim1=T&lang=EN", (r) => parsePtPerM2(r));

export const lvlNo = simple("lvl-no", "https://www.ssb.no/en/statbank/table/06035", "NLOD 2.0 (Statistics Norway)",
  "https://data.ssb.no/api/v0/en/table/06035", (r) => parseNoPerM2(r),
  post({ query: [item("Region", "0"), { code: "Boligtype", selection: { filter: "all", values: ["*"] } }, { code: "ContentsCode", selection: { filter: "all", values: ["*"] } }, top("Tid", 1)], ...csv }));

const DVF_URL = "https://data-pipeline-open.s3.sbg.io.cloud.ovh.net/dvf/stats_whole_period.csv";
export const lvlFr = simple("lvl-fr", "https://www.data.gouv.fr/fr/datasets/statistiques-dvf/", "Licence Ouverte 2.0 (DVF, Etalab / DGFiP)",
  DVF_URL, (r) => parseFrPerM2(r, "2021-2025"));

export const lvlDk = simple("lvl-dk", "https://www.statbank.dk/EJ131", "CC BY 4.0 (Statistics Denmark)",
  "https://api.statbank.dk/v1/data/EJ131/CSV?lang=en&REGION=000&EJENDOMSKATE=*&BN%C3%98GLE=3&Tid=*", (r) => parseDkLevel(r));

export const rateSe = simple("rate-se", "https://www.statistikdatabasen.scb.se/pxweb/en/ssd/START__FM__FM5001__FM5001C/RantaT04N/", "CC0 (SCB open data)",
  "https://api.scb.se/OV0104/v1/doris/en/ssd/FM/FM5001/FM5001C/RantaT04N", (r) => parseSeRate(r),
  post({ query: [item("Referenssektor", "1"), item("Avtal", "0100"), item("Rantebindningstid", "1"), top("Tid", 1)], ...csv }));

export const rateNo = simple("rate-no", "https://www.ssb.no/en/statbank/table/10738", "NLOD 2.0 (Statistics Norway)",
  "https://data.ssb.no/api/v0/en/table/10738", (r) => parseNoRate(r),
  post({ query: [item("Utlanstype", "70"), item("Sektor", "04b"), item("Rentebinding", "99"), top("Tid", 1)], ...csv }));

export const rateAu = simple("rate-au", "https://www.rba.gov.au/statistics/tables/#interest-rates", "RBA (copyright notice, source named)",
  "https://www.rba.gov.au/statistics/tables/csv/f6-data.csv", (r) => parseAuRate(r), undefined, true);

export const rateDk = simple("rate-dk", "https://www.statbank.dk/DNRNURI", "Danmarks Nationalbank (source named)",
  "https://api.statbank.dk/v1/data/DNRNURI/CSV?lang=en&DATA=AL51EFFR&INDSEK=1400&VALUTA=Z01&L%C3%98BETID1=ALLE&RENTFIX=ALLE&LAANSTR=ALLE&Tid=*", (r) => parseDkRate(r));

const NAC: Readonly<Record<string, string>> = { SE: "SEK", NO: "NOK", DK: "DKK" };
export const incEurostatNac = simple("inc-eurostat-nac", "https://ec.europa.eu/eurostat/databrowser/view/ilc_di03", "CC BY 4.0",
  "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_di03?format=JSON&lastTimePeriod=1&age=TOTAL&sex=T&unit=NAC&statinfo=MED_EI&geo=SE&geo=NO&geo=DK",
  (r) => parseEurostatNac(r, NAC));

export const incAuWpi = simple("inc-au-wpi", "https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/wage-price-index-australia", "CC BY 4.0 (Australian Bureau of Statistics)",
  "https://data.api.abs.gov.au/rest/data/WPI/1.THRPEB.7.TOT.20.AUS.Q?startPeriod=2015-Q1&format=csv",
  (r) => parseAuWpi(r), { headers: { Accept: "application/vnd.sdmx.data+csv" } });

export const PASS2_FETCHERS: readonly Fetcher[] = [incAuWpi, lvlFi, lvlPt, lvlNo, lvlFr, lvlDk, rateSe, rateNo, rateAu, rateDk, incEurostatNac];
