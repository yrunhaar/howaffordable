"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@family/ui/motion/Reveal";
import { localizedCountryName } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { HISTORICAL_PRICE_TO_INCOME, OECD_AVERAGE } from "@/data/historical-affordability";
import { COUNTRIES, COUNTRY_CODES } from "@/data/housing-data";
import { interpolate } from "@/lib/i18n";
import { BASIS_COPY } from "@/lib/i18n/basis-copy";
import type { HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import { CountriesChart } from "./CountriesChart";
import { TrendChart } from "./TrendChart";

export interface HomeChartsProps {
  readonly code: string;
  readonly locale: LocaleCode;
  /** The reader's own ratio (years of take-home pay). */
  readonly ratio: number;
  readonly copy: HomeBroadsheetCopy;
  readonly countryName: string;
}

type Tab = "time" | "countries";

/** Chapter 01: tabbed charts (history, by country) with draw-in on scroll. */
export function HomeCharts({ code, locale, ratio, copy, countryName }: HomeChartsProps) {
  const [tab, setTab] = useState<Tab>("time");
  const bcp47 = LOCALES[locale].bcp47;
  const one = useMemo(() => new Intl.NumberFormat(bcp47, { minimumFractionDigits: 0, maximumFractionDigits: 1 }), [bcp47]);
  const fmt = (n: number) => `${one.format(n)}${copy.yearsUnit === "×" ? "×" : ""}`;
  const series = HISTORICAL_PRICE_TO_INCOME[code] ?? [];
  const rows = useMemo(
    () =>
      COUNTRY_CODES.map((c) => ({ code: c, label: localizedCountryName(c, locale, COUNTRIES[c].name), value: Math.round((COUNTRIES[c].medianHomePrice / COUNTRIES[c].medianHouseholdIncome) * 10) / 10 })).sort((a, b) => b.value - a.value),
    [locale],
  );
  const tabs: readonly { id: Tab; label: string }[] = series.length > 1
    ? [{ id: "time", label: copy.tabTime }, { id: "countries", label: copy.tabCountries }]
    : [{ id: "countries", label: copy.tabCountries }];
  const active = tabs.some((t) => t.id === tab) ? tab : tabs[0].id;
  const caption = active === "time" ? interpolate(copy.capTime, { country: countryName }) : copy.capCountries;
  return (
    <Reveal as="section" className="container-page pt-12" aria-labelledby="ch-01">
      <header className="grid gap-x-6 border-t border-fg pt-6 md:grid-cols-[64px_minmax(0,1fr)]">
        <span className="num text-sm font-semibold leading-[1.9] text-accent-text">01</span>
        <h2 id="ch-01" className="m-0 font-display text-3xl font-medium">{copy.chartH2}</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-fg-muted md:col-start-2">{copy.chartDek}</p>
      </header>
      <figure className="m-0 mt-12 md:pl-[88px]">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <figcaption className="max-w-[48ch] text-base font-semibold">{caption}</figcaption>
          {tabs.length > 1 ? (
            <div role="tablist" aria-label={copy.chartH2} className="flex gap-6">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active === t.id}
                  onClick={() => setTab(t.id)}
                  className={`cursor-pointer py-1.5 text-sm font-medium transition-[color,box-shadow] duration-300 ${active === t.id ? "text-fg shadow-[inset_0_-2px_0_var(--accent)]" : "text-fg-subtle hover:text-fg"}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <Reveal key={active} fade={false} className="min-h-[250px]">
          {active === "time" ? (
            <TrendChart series={series} panel={OECD_AVERAGE} name={countryName} panelLabel={copy.panel} youLabel={copy.you} you={ratio} fmt={fmt} ariaLabel={caption} />
          ) : (
            <CountriesChart rows={rows} youCode={code} youLabel={copy.you} fmt={fmt} />
          )}
        </Reveal>
        <p className="mt-4 text-xs text-fg-subtle">{copy.note}</p>
        <div className="mt-2">
          <ProvenanceBadge dataset="idx-oecd-hpi" label={BASIS_COPY[locale].teaserBadge(COUNTRY_CODES.length)} />
        </div>
      </figure>
    </Reveal>
  );
}
