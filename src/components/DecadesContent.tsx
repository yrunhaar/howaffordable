"use client";

import {
  HISTORICAL_PRICE_TO_INCOME,
  OECD_AVERAGE,
} from "@/data/historical-affordability";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import type { DecadesCopy } from "@/lib/i18n/content/decades";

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
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <article className="max-w-3xl mx-auto">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold mb-4">
          {copy.h1}
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed mb-10">
          {copy.intro}
        </p>

        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-4">
            {copy.tableHeading}
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            {copy.tableText}
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-bg-card shadow-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-muted text-xs uppercase tracking-wider text-left border-b border-border-subtle">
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
                    className="border-b border-border-subtle/50 last:border-b-0"
                  >
                    <td className="py-3 px-4">
                      <span className="mr-2">{country.flag}</span>
                      <span className="text-text-primary">{getCountryByIso2(country.code)?.forms[locale].name ?? country.name}</span>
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
                <tr className="border-t-2 border-border-subtle bg-bg-card-hover/40">
                  <td className="py-3 px-4 font-semibold text-text-muted">
                    {copy.oecdAverage}
                  </td>
                  {oecdCells.map((cell, i) => (
                    <td
                      key={i}
                      className="py-3 px-4 text-right tabular-nums text-text-muted"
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
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-4">{copy.whatHeading}</h2>
          <p className="text-text-secondary leading-relaxed mb-3">{copy.whatIntro}</p>
          <ol className="list-decimal list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            {copy.drivers.map(([h, t]) => (
              <li key={h}>
                <strong className="text-text-primary">{h}</strong> {t}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-4">{copy.easedHeading}</h2>
          <p className="text-text-secondary leading-relaxed">{copy.eased}</p>
        </section>

        <section className="mb-10">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-4">{copy.readHeading}</h2>
          <ul className="list-disc list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            {copy.readItems.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-4">
            {copy.sourcesHeading}
          </h2>
          <ul className="list-disc list-inside text-text-secondary leading-relaxed space-y-2 ml-2">
            <li>
              <a
                href="https://www.oecd.org/housing/data/affordable-housing-database/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-periwinkle hover:underline"
              >
                {copy.oecdSource}
              </a>
            </li>
            <li>
              <a
                href="https://www.bis.org/statistics/pp_selected.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-periwinkle hover:underline"
              >
                {copy.bisSource}
              </a>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
