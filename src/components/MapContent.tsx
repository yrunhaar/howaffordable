"use client";

import { useState, useMemo } from "react";
import { useDictionary, useLanguage } from "./LanguageProvider";
import {
  COUNTRIES,
  COUNTRY_CODES,
  type CountryCode,
} from "@/data/housing-data";
import WorldMap from "@family/ui/WorldMap";
import { MAP_ARIA_LABEL } from "@/lib/i18n/map-aria";
import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";
import { fmtNumber, fmtPercent, fmtCompactCurrency } from "@family/lib/format";

type Metric = "priceToIncome" | "mortgageRate" | "medianPrice";

// USD-equivalent estimates so the legend has a single comparable axis. Used
// only for the "median price" metric; rough monthly purchasing-power equivalents.
const USD_FX: Readonly<Record<string, number>> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.26,
  CAD: 0.74,
  AUD: 0.66,
  NZD: 0.61,
  JPY: 0.0067,
  CNY: 0.139,
  CHF: 1.13,
  SEK: 0.094,
  NOK: 0.092,
  DKK: 0.144,
  PLN: 0.246,
  CZK: 0.043,
  HUF: 0.0027,
  RON: 0.218,
  TRY: 0.029,
  RUB: 0.011,
  BRL: 0.20,
  MXN: 0.057,
  ZAR: 0.054,
  KRW: 0.00073,
  INR: 0.012,
  IDR: 0.000063,
  THB: 0.029,
  VND: 0.000041,
  SGD: 0.74,
  MYR: 0.21,
  PHP: 0.018,
  PKR: 0.0036,
  BDT: 0.0091,
  AED: 0.27,
  ILS: 0.27,
  SAR: 0.27,
  EGP: 0.020,
  NGN: 0.00067,
  KES: 0.0078,
  MAD: 0.10,
  ARS: 0.0011,
};

function toUSD(value: number, currency: string): number {
  const fx = USD_FX[currency];
  return Number.isFinite(fx) && fx ? value * fx : value;
}

const METRIC_CONFIG: Record<
  Metric,
  {
    readonly accessor: (c: (typeof COUNTRIES)[CountryCode]) => number;
    readonly unit: string;
    readonly format: (v: number, locale: LocaleCode) => string;
    readonly scaleMin: number;
    readonly scaleMax: number;
    readonly stops: readonly string[];
  }
> = {
  priceToIncome: {
    accessor: (c) => c.medianHomePrice / Math.max(1, c.medianHouseholdIncome),
    unit: "× income",
    format: (v, l) => `${fmtNumber(l, v, 1)}×`,
    scaleMin: 2,
    scaleMax: 14,
    stops: ["#deefe5", "#7fb89c", "#d4a64a", "#A5404E"],
  },
  mortgageRate: {
    accessor: (c) => c.mortgageRatePct,
    unit: "%",
    format: (v, l) => fmtPercent(l, v, 1),
    scaleMin: 1,
    scaleMax: 25,
    stops: ["#deefe5", "#7fb89c", "#d4a64a", "#A5404E"],
  },
  medianPrice: {
    accessor: (c) => toUSD(c.medianHomePrice, c.currency),
    unit: "USD",
    format: (v, l) => fmtCompactCurrency(l, v),
    scaleMin: 30_000,
    scaleMax: 1_000_000,
    stops: ["#deefe5", "#7fb89c", "#d4a64a", "#A5404E"],
  },
};

export default function MapContent() {
  const t = useDictionary();
  const { locale } = useLanguage();
  const [metric, setMetric] = useState<Metric>("priceToIncome");

  const cfg = METRIC_CONFIG[metric];

  const dataByCountry = useMemo(() => {
    const out: Record<string, number> = {};
    for (const code of COUNTRY_CODES) {
      out[code] = cfg.accessor(COUNTRIES[code]);
    }
    return out;
  }, [cfg]);

  const metricLabels: Record<Metric, string> = {
    priceToIncome: t.map.metricPriceToIncome,
    mortgageRate: t.map.metricMortgageRate,
    medianPrice: t.map.metricMedianPrice,
  };

  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-5xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3 text-center">
          {t.map.title}
        </h1>
        <p className="text-fg-muted text-lg leading-relaxed text-center mb-8 max-w-2xl mx-auto">
          {t.map.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {(Object.keys(metricLabels) as Metric[]).map((m) => {
            const active = metric === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMetric(m)}
                aria-pressed={active}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-accent text-white"
                    : "border border-hairline text-fg-muted hover:text-fg"
                }`}
              >
                {metricLabels[m]}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-hairline bg-surface-raised p-4 sm:p-6">
          <WorldMap
            dataByCountry={dataByCountry}
            scale={{
              min: cfg.scaleMin,
              max: cfg.scaleMax,
              stops: cfg.stops,
              noData: "var(--surface-sunken)",
            }}
            unit={cfg.unit}
            formatValue={(v: number) => cfg.format(v, locale)}
            hrefForCountry={(code) => localePath(locale, `/${code.toLowerCase()}`)}
            ariaLabel={MAP_ARIA_LABEL[locale]}
            noDataLabel={t.map.noDataLabel}
            belowLabel={t.map.legendLow}
            aboveLabel={t.map.legendHigh}
          />
        </div>

        <p className="text-xs text-fg-muted mt-4 text-center">{t.map.source}</p>
      </article>
    </main>
  );
}
