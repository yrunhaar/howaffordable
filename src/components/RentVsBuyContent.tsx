"use client";

import { useMemo, useState } from "react";
import { SourceBadge } from "@family/ui/SourceBadge";
import { COUNTRIES, COUNTRY_CODES } from "@/data/housing-data";
import provenance from "@/generated/provenance.json";
import { basisLabel } from "@/lib/i18n/data-copy";
import { rentVsBuy } from "@/lib/rent-vs-buy";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import type { RentVsBuyCopy } from "@/lib/i18n/content/rent-vs-buy";

type Prov = { source_url: string; updated_at: string; latest_year: number };
const P = provenance as unknown as Record<string, Prov>;


/** Pure calculator: the user's rent and deposit; price and rate default to the sourced figures. */
export default function RentVsBuyContent({ locale, copy }: { readonly locale: LocaleCode; readonly copy: RentVsBuyCopy }) {
  const money = (v: number, cur: string): string => `${Math.round(v).toLocaleString(LOCALES[locale].bcp47)} ${cur}`;
  const [code, setCode] = useState<string>(COUNTRY_CODES[0] ?? "");
  const c = COUNTRIES[code];
  const [rent, setRent] = useState("");
  const [price, setPrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [years, setYears] = useState("25");

  const result = useMemo(() => {
    if (!c) return null;
    const monthlyRent = Number(rent);
    if (!(monthlyRent > 0)) return null;
    return rentVsBuy({
      price: price ? Number(price) : c.medianHomePrice,
      depositFraction: deposit ? Number(deposit) / 100 : c.minDownPaymentFraction,
      annualRatePct: c.mortgageRatePct,
      years: Number(years) || 25,
      monthlyRent,
    });
  }, [c, rent, price, deposit, years]);

  const field = "w-full rounded-lg border border-hairline bg-surface-raised px-3 py-2";
  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">{copy.h1}</h1>
        <p className="text-fg-muted text-lg leading-relaxed mb-8">
          {copy.intro}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <label className="block">{copy.country}
            <select className={field} value={code} onChange={(e) => setCode(e.target.value)}>
              {COUNTRY_CODES.map((k) => <option key={k} value={k}>{COUNTRIES[k]!.flag} {getCountryByIso2(k)?.forms[locale].name ?? COUNTRIES[k]!.name}</option>)}
            </select>
          </label>
          <label className="block">{copy.rent}{c ? ` (${c.currency})` : ""}
            <input className={field} inputMode="decimal" value={rent} onChange={(e) => setRent(e.target.value)} />
          </label>
          <label className="block">{copy.price}{c ? ` (${copy.byDefault} ${money(c.medianHomePrice, c.currency)})` : ""}
            <input className={field} inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
          </label>
          <label className="block">{copy.deposit}{c ? ` (${copy.byDefault} ${Math.round(c.minDownPaymentFraction * 100)}%)` : ""}
            <input className={field} inputMode="decimal" value={deposit} onChange={(e) => setDeposit(e.target.value)} />
          </label>
          <label className="block">{copy.term}
            <input className={field} inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
          </label>
        </div>
        {c && (
          <div className="mb-6">
            <SourceBadge labels={{ source: copy.sourceLabel, updated: copy.updatedLabel }} source={`${copy.mortgageRate} ${c.mortgageRatePct.toLocaleString(LOCALES[locale].bcp47, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`} year={P[c.rateDataset]?.latest_year ?? 0} updated={P[c.rateDataset]?.updated_at ?? ""} href={P[c.rateDataset]?.source_url ?? ""} />
            <SourceBadge labels={{ source: copy.sourceLabel, updated: copy.updatedLabel }} source={`${copy.priceBadge}: ${basisLabel(locale, c.priceBasis)}`} year={P[c.priceDataset]?.latest_year ?? 0} updated={P[c.priceDataset]?.updated_at ?? ""} href={P[c.priceDataset]?.source_url ?? ""} />
          </div>
        )}
        {c && result && (
          <section aria-live="polite" className="rounded-xl border border-hairline bg-surface-raised p-5 space-y-2">
            <p>{copy.loan}: <strong>{money(result.loan, c.currency)}</strong></p>
            <p>{copy.payment}: <strong>{money(result.monthlyPayment, c.currency)}</strong></p>
            <p>{copy.priceToRent}: <strong>{result.priceToAnnualRent.toLocaleString(LOCALES[locale].bcp47, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong></p>
            <p>
              {copy.gap}: <strong>{money(Math.abs(result.monthlyGap), c.currency)}</strong>
              {" "}{result.monthlyGap > 0 ? copy.more : copy.less}. {copy.caveat}
            </p>
          </section>
        )}
      </article>
    </main>
  );
}
