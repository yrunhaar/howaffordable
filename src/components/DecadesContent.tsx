"use client";

import {
  HISTORICAL_PRICE_TO_INCOME,
  OECD_AVERAGE,
} from "@/data/historical-affordability";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import type { DecadesCopy } from "@/lib/i18n/content/decades";
import { PullQuote } from "@family/ui/PullQuote";
import { QUOTES } from "@/lib/quotes";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import { localizedCountryName } from "@family/i18n/countries";
import DataCallout from "./DataCallout";

const COUNTRIES_TO_SHOW: CountryCode[] = [...COUNTRY_CODES];
const DECADES = [1990, 2000, 2010, 2020, 2024] as const;

export default function DecadesContent({ locale, copy }: { readonly locale: LocaleCode; readonly copy: DecadesCopy }) {
  const fmt = (n: number) => `${n.toLocaleString(LOCALES[locale].bcp47, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}×`;
  const rows = COUNTRIES_TO_SHOW.map((code) => {
    const country = COUNTRIES[code];
    const series = HISTORICAL_PRICE_TO_INCOME[code] ?? [];
    const cells = DECADES.map((year) => {
      // Find the closest data point at or before the target year
      const closest = series
        .filter((p) => p.year <= year)
        .sort((a, b) => b.year - a.year)[0];
      return closest ? { year: closest.year, ratio: closest.priceToIncome } : null;
    });
    return { country, cells };
  });

  const oecdCells = DECADES.map((year) => {
    const closest = OECD_AVERAGE.filter((p) => p.year <= year).sort(
      (a, b) => b.year - a.year,
    )[0];
    return closest ? { year: closest.year, ratio: closest.priceToIncome } : null;
  });

  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
          {copy.h1}
        </h1>
        <p className="text-fg-muted text-lg leading-relaxed mb-10">
          {copy.intro}
        </p>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">
            {copy.tableHeading}
          </h2>
          <p className="text-fg-muted leading-relaxed mb-4">
            {copy.tableText}
          </p>
          <div className="overflow-x-auto rounded-lg border border-hairline bg-surface-raised">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-fg-muted text-xs uppercase tracking-wider text-left border-b border-hairline">
                  <th className="py-3 px-4">{copy.colCountry}</th>
                  {DECADES.map((d) => (
                    <th key={d} className="py-3 px-4 text-right">
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ country, cells }) => (
                  <tr
                    key={country.code}
                    className="border-b border-hairline/50 last:border-b-0"
                  >
                    <td className="py-3 px-4">
                      <span className="mr-2">{country.flag}</span>
                      <span className="text-fg">{getCountryByIso2(country.code)?.forms[locale].name ?? country.name}</span>
                    </td>
                    {cells.map((cell, i) => (
                      <td
                        key={i}
                        className="py-3 px-4 text-right tabular-nums font-semibold"
                      >
                        {cell ? fmt(cell.ratio) : "—"}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t-2 border-hairline bg-surface-sunken/40">
                  <td className="py-3 px-4 font-semibold text-fg-muted">
                    {copy.oecdAverage}
                  </td>
                  {oecdCells.map((cell, i) => (
                    <td
                      key={i}
                      className="py-3 px-4 text-right tabular-nums text-fg-muted"
                    >
                      {cell ? fmt(cell.ratio) : "—"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">{copy.whatHeading}</h2>
          <p className="text-fg-muted leading-relaxed mb-3">{copy.whatIntro}</p>
          <ol className="list-decimal list-inside text-fg-muted leading-relaxed space-y-2 ml-2">
            {copy.drivers.map(([h, t]) => (
              <li key={h}>
                <strong className="text-fg">{h}</strong> {t}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold mb-4">{copy.readHeading}</h2>
          <ul className="list-disc list-inside text-fg-muted leading-relaxed space-y-2 ml-2">
            {copy.readItems.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold mb-4">
            {copy.sourcesHeading}
          </h2>
          <ul className="list-disc list-inside text-fg-muted leading-relaxed space-y-2 ml-2">
            <li>
              <a
                href="https://data-explorer.oecd.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-text hover:underline"
              >
                {copy.oecdSource}
              </a>
            </li>
            <li>
              <a
                href="https://www.bis.org/statistics/pp_selected.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-text hover:underline"
              >
                {copy.bisSource}
              </a>
            </li>
          </ul>
        </section>
      </article>
      <DataCallout code="FI" locale={locale} kind="fell" countryName={localizedCountryName("FI", locale, "Finland")} source="Statistics Finland + Eurostat" />
      <PullQuote {...QUOTES.sdg111} sourceLabel={HOME_V2[locale].quoteSource} />
    </main>
  );
}
