"use client";

import { SourceBadge } from "@family/ui/SourceBadge";
import { useLanguage } from "./LanguageProvider";
import { DATA_COPY, basisLabel } from "@/lib/i18n/data-copy";
import { sourceLabel } from "@/lib/i18n/source-labels";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES } from "@family/i18n/locales";
import { COUNTRIES, COUNTRY_CODES, PENDING_COUNTRIES } from "@/data/housing-data";
import provenance from "@/generated/provenance.json";

type Prov = { source_url: string; updated_at: string; latest_year: number; source_id: string };
const P = provenance as unknown as Record<string, Prov>;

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
                P[id] ? <SourceBadge key={id} source={sourceLabel(locale, id) ?? id} year={P[id]!.latest_year} updated={P[id]!.updated_at} href={P[id]!.source_url} /> : null,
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
