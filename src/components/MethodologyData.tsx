"use client";

import { SourceBadge } from "@family/ui/SourceBadge";
import { useLanguage } from "./LanguageProvider";
import { DATA_COPY, basisLabel } from "@/lib/i18n/data-copy";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES } from "@family/i18n/locales";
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
  const { locale } = useLanguage();
  const d = DATA_COPY[locale];
  const nf = (n: number): string => n.toLocaleString(LOCALES[locale].bcp47);
  const periodOf = (code: string): string => {
    const c = COUNTRIES[code]!;
    const m = /^(.+) rolled to (.+)$/.exec(c.pricePeriod);
    return m ? d.rolledTo(m[1]!, m[2]!) : c.pricePeriod;
  };
  return (
    <section className="mt-12" aria-labelledby="method-data">
      <h2 id="method-data" className="font-display text-2xl font-bold mb-3">
        {d.heading(COUNTRY_CODES.length)}
      </h2>
      <p className="text-fg-muted leading-relaxed mb-4">{d.prose}</p>
      <ul className="space-y-4">
        {COUNTRY_CODES.map((code) => {
          const c = COUNTRIES[code]!;
          return (
            <li key={code}>
              <p className="font-semibold">{c.flag} {getCountryByIso2(code)?.forms[locale].name ?? c.name} <span className="font-normal text-fg-muted">({basisLabel(locale, c.priceBasis)}, {periodOf(code)})</span></p>
              {c.perM2 && (
                <p className="text-sm text-fg-muted">{d.perM2Line(nf(c.perM2.anchor), c.currency, c.perM2.anchorPeriod, c.perM2.areaM2)}</p>
              )}
              <p className="text-sm text-fg-muted">{d.buys(c.m2PerYearIncome, basisLabel(locale, c.m2Basis))}</p>
              {[c.priceDataset, c.incomeDataset, c.rateDataset].map((id) =>
                P[id] ? <SourceBadge key={id} source={LABEL[id] ?? id} year={P[id]!.latest_year} updated={P[id]!.updated_at} href={P[id]!.source_url} /> : null,
              )}
            </li>
          );
        })}
      </ul>
      {Object.keys(PENDING_COUNTRIES).length > 0 && (
        <p className="mt-6 text-sm text-fg-muted">
          {d.pending}: {Object.entries(PENDING_COUNTRIES).map(([k, v]) => `${k} (${v.join(", ")})`).join("; ")}.
        </p>
      )}
    </section>
  );
}
