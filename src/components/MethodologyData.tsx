import { SourceBadge } from "@family/ui/SourceBadge";
import { COUNTRIES, COUNTRY_CODES, PENDING_COUNTRIES } from "@/data/housing-data";
import provenance from "@/generated/provenance.json";

type Prov = { source_url: string; updated_at: string; latest_year: number; source_id: string };
const P = provenance as unknown as Record<string, Prov>;

const LABEL: Readonly<Record<string, string>> = {
  "lvl-us": "US Census Bureau / HUD via FRED, median sales price of new houses",
  "lvl-gb": "HM Land Registry, UK House Price Index (average price)",
  "lvl-ie": "CSO Ireland, median price of market-based household purchases",
  "lvl-nl": "CBS Netherlands, average price of existing dwellings",
  "lvl-be": "Statbel, median price of houses with 2 or 3 fronts",
  "lvl-fi": "Statistics Finland, average price per m² of old dwellings in housing companies",
  "lvl-pt": "INE Portugal, median price per m² of family housing sales to households",
  "lvl-no": "Statistics Norway table 06035, price per m² by dwelling type (annual)",
  "lvl-fr": "DVF (Etalab / DGFiP), sales-weighted mean of département medians per m²",
  "lvl-dk": "Statistics Denmark EJ131, average price of one-family houses",
  "lvl-se": "SCB, average purchase price of single-family houses",
  "lvl-au": "ABS, mean price of residential dwellings",
  "rate-se": "SCB, new and renegotiated housing loans to households",
  "rate-no": "Statistics Norway 10738, new dwelling-secured repayment loans to households",
  "rate-au": "RBA table F6, new owner-occupier loans funded in the month",
  "rate-dk": "Danmarks Nationalbank, new mortgage-bank loans to households",
  "inc-eurostat-nac": "Eurostat EU-SILC, median equivalised net income (national currency)",
  "idx-oecd-hpi": "OECD analytical house price indices",
  "inc-us-fred": "US Census Bureau via FRED, median household income",
  "inc-eurostat-ilc": "Eurostat EU-SILC, median equivalised net income",
  "inc-oecd-idd": "OECD Income Distribution Database, median equivalised disposable income",
  "rate-us": "Freddie Mac PMMS via FRED, 30-year fixed",
  "rate-ecb": "ECB MIR, new house-purchase loans to households",
  "rate-gb": "Bank of England, quoted household mortgage rate",
};

/** Country-by-country sources, years and the roll-forward method, generated from the pipeline. */
export default function MethodologyData() {
  return (
    <section className="mt-12" aria-labelledby="method-data">
      <h2 id="method-data" className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-3">
        Data, country by country ({COUNTRY_CODES.length} countries)
      </h2>
      <p className="text-text-secondary leading-relaxed mb-4">
        The price level is anchored to a national statistics office at its latest period. It is then moved forward to
        the latest period of the OECD house price index: level now = anchor level x index now / index at the anchor
        period. When the anchor is as recent as the index, it is used unchanged. Income is the latest published
        median. Where the source is equivalised income per person (Eurostat, OECD), household income is that figure x
        1.5, the OECD modified scale for a two-adult household. Deposit sizes are model assumptions, not data. Where a source gives only a price per m² (FI, PT, NO, FR), the
        dwelling price is that price per m² x a reference floor area of 80 m², a disclosed assumption that is the same for
        every country. The m² a median household can buy with one year of income needs no such assumption where the
        source is per m².
        Countries missing a sourced price level, income or mortgage rate are not published.
      </p>
      <ul className="space-y-4">
        {COUNTRY_CODES.map((code) => {
          const c = COUNTRIES[code]!;
          return (
            <li key={code}>
              <p className="font-semibold">{c.flag} {c.name} <span className="font-normal text-text-secondary">({c.priceBasis}, {c.pricePeriod})</span></p>
              {c.perM2 && (
                <p className="text-sm text-text-secondary">
                  Price per m² ({c.perM2.anchor.toLocaleString("en")} {c.currency}, {c.perM2.anchorPeriod}) x {c.perM2.areaM2} m² (reference assumption) = dwelling price.
                </p>
              )}
              <p className="text-sm text-text-secondary">
                One year of median household income buys {c.m2PerYearIncome} m² ({c.m2Basis}).
              </p>
              {[c.priceDataset, c.incomeDataset, c.rateDataset].map((id) =>
                P[id] ? <SourceBadge key={id} source={LABEL[id] ?? id} year={P[id]!.latest_year} updated={P[id]!.updated_at} href={P[id]!.source_url} /> : null,
              )}
            </li>
          );
        })}
      </ul>
      {Object.keys(PENDING_COUNTRIES).length > 0 && (
        <p className="mt-6 text-sm text-text-secondary">
          Not published yet (missing sourced data): {Object.entries(PENDING_COUNTRIES).map(([k, v]) => `${k} (${v.join(", ")})`).join("; ")}.
        </p>
      )}
    </section>
  );
}
