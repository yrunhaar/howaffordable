"use client";

import { fmtPercent } from "@family/lib/format";
import { useMemo, useState } from "react";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { formatCurrency, formatNumber } from "@/lib/format";
import { localizedCountryName } from "@family/i18n/countries";
import { BASIS_COPY, basisLines } from "@/lib/i18n/basis-copy";
import { DATA_COPY } from "@/lib/i18n/data-copy";

const DEFAULT_PICKS: CountryCode[] = COUNTRY_CODES.slice(0, 5);

export default function CompareContent() {
  const t = useDictionary();
  const { locale } = useLanguage();
  const k = BASIS_COPY[locale];
  const nameOf = (code: CountryCode): string => localizedCountryName(code, locale, COUNTRIES[code].name);
  const [picks, setPicks] = useState<CountryCode[]>(DEFAULT_PICKS);

  const sorted = useMemo(
    () =>
      [...COUNTRY_CODES].sort((a, b) => localizedCountryName(a, locale, a).localeCompare(localizedCountryName(b, locale, b), locale)),
    [locale],
  );

  const removeCountry = (code: CountryCode) => setPicks((p) => p.filter((c) => c !== code));
  const addCountry = (code: string) => {
    if (code in COUNTRIES) {
      const c = code as CountryCode;
      if (!picks.includes(c)) setPicks([...picks, c]);
    }
  };

  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {t.nav.compare}
        </h1>
        <p className="text-fg-muted text-lg leading-relaxed mb-10">
          {k.compareIntro}
        </p>

      <div className="rounded-lg border border-hairline bg-surface-raised p-6 mb-6 flex flex-wrap items-center gap-2">
        {picks.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => removeCountry(code)}
            aria-label={`${k.remove} ${nameOf(code)}`}
            className="inline-flex items-center gap-1 rounded-full border border-hairline px-3 py-1 text-sm hover:border-accent"
          >
            <span>{COUNTRIES[code].flag}</span>
            <span>{nameOf(code)}</span>
            <span className="text-fg-muted">×</span>
          </button>
        ))}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value) addCountry(e.target.value);
            e.currentTarget.value = "";
          }}
          className="px-3 py-1 rounded-full border border-hairline bg-surface-raised text-sm text-fg-muted"
        >
          <option value="">{k.addCountry}</option>
          {sorted.filter((c) => !picks.includes(c)).map((code) => (
            <option key={code} value={code}>
              {COUNTRIES[code].flag} {nameOf(code)}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-lg border border-hairline bg-surface-raised p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-fg-muted text-xs uppercase tracking-wider text-left border-b border-hairline">
              <th className="py-2 pr-3">{k.country}</th>
              <th className="py-2 px-3 text-right">{k.homePrice}</th>
              <th className="py-2 px-3 text-right">{k.householdIncome}</th>
              <th className="py-2 px-3 text-right">{k.priceToIncome}</th>
              <th className="py-2 pl-3 text-right">{k.mortgageRate}</th>
            </tr>
          </thead>
          <tbody>
            {picks
              .map((code) => COUNTRIES[code])
              .sort(
                (a, b) =>
                  b.medianHomePrice / b.medianHouseholdIncome -
                  a.medianHomePrice / a.medianHouseholdIncome,
              )
              .map((c) => {
                const ratio = c.medianHomePrice / c.medianHouseholdIncome;
                return (
                  <tr key={c.code} className="border-b border-hairline/50">
                    <td className="py-3 pr-3">
                      <span className="mr-2">{c.flag}</span>
                      <span className="text-fg">{nameOf(c.code)}</span>
                    </td>
                    <td className="py-3 px-3 text-right text-fg font-semibold">
                      {formatCurrency(c.medianHomePrice, c.currency, locale)}
                    </td>
                    <td className="py-3 px-3 text-right text-fg-muted">
                      {formatCurrency(c.medianHouseholdIncome, c.currency, locale)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="font-semibold text-accent-text">{formatNumber(ratio, locale)}×</span>
                    </td>
                    <td className="py-3 pl-3 text-right text-fg-muted">
                      {fmtPercent(locale, c.mortgageRatePct, 2)}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      <ul className="mt-6 space-y-2 text-xs text-fg-muted" data-basis-list>
        {picks.map((code) => {
          const c = COUNTRIES[code];
          const b = basisLines(locale, c, (v) => formatCurrency(v, c.currency, locale), DATA_COPY[locale].rolledTo);
          return (
            <li key={code}>
              <span className="font-semibold text-fg">{c.flag} {nameOf(code)}</span>: {k.priceLabel}: {b.price}. {k.incomeLabel}: {b.income}.
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-fg-muted">{k.notLikeForLike} {k.compareFoot}</p>
      </article>
    </main>
  );
}
