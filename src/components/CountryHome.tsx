"use client";

import {
  COUNTRIES,
  COUNTRY_CODES,
  type CountryHousingData,
} from "@/data/housing-data";
import {
  HISTORICAL_PRICE_TO_INCOME,
  OECD_AVERAGE,
} from "@/data/historical-affordability";
import { formatCurrency } from "@/lib/format";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { interpolate } from "@/lib/i18n";
import { localizedCountryName, getCountryByIso2 } from "@family/i18n/countries";
import AffordabilityCalculator from "./AffordabilityCalculator";
import ProvenanceBadge from "./ProvenanceBadge";
import { GLOBAL_ANCHORS } from "@/data/housing-data";
import { BASIS_COPY, basisLines } from "@/lib/i18n/basis-copy";
import { DATA_COPY } from "@/lib/i18n/data-copy";
import { computeAffordability, defaultInputs } from "@/lib/affordability";
import { SITE_COPY } from "@/lib/i18n/site-copy";
import { SITE_URL } from "@/site.config";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localePath } from "@family/i18n/urls";
import { fmtNumber, fmtPercent } from "@family/lib/format";
import { BigNumber } from "@family/ui/BigNumber";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { CompareBars } from "@family/ui/CompareBars";
import { RankStrip } from "@family/ui/RankStrip";
import { ShareSheet } from "@family/ui/ShareSheet";
import { PullQuote } from "@family/ui/PullQuote";
import { QUOTES } from "@/lib/quotes";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import DataCallout from "./DataCallout";

interface Props {
  readonly country: CountryHousingData;
}

/**
 * Country-specific landing page rendered at `/{country}` and
 * `/{locale}/{country}`. All copy reads from `t.country.*` so each locale
 * presents native text and Google indexes it as a real translated page.
 */
export default function CountryHome({ country }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();

  const ratio = country.medianHomePrice / country.medianHouseholdIncome;
  const ranked = [...COUNTRY_CODES]
    .map((c) => ({
      code: c,
      ratio: COUNTRIES[c].medianHomePrice / COUNTRIES[c].medianHouseholdIncome,
    }))
    .sort((a, b) => b.ratio - a.ratio);
  const rank = ranked.findIndex((r) => r.code === country.code) + 1;
  const total = ranked.length;

  const verdict =
    ratio < 4
      ? { color: "var(--positive)", label: t.country.verdictAffordable }
      : ratio < 6
        ? { color: "var(--accent)", label: t.country.verdictStretch }
        : ratio < 10
          ? { color: "var(--warning)", label: t.country.verdictUnaffordable }
          : { color: "var(--accent)", label: t.country.verdictOutOfReach };

  const result = computeAffordability(defaultInputs(country), country);
  const localeName = localizedCountryName(country.code, locale, country.name);

  const histSeries = HISTORICAL_PRICE_TO_INCOME[country.code] ?? [];
  const oldestPoint = histSeries[0] ?? null;
  const peakPoint =
    histSeries.length > 0
      ? histSeries.reduce(
          (peak, p) => (p.priceToIncome > peak.priceToIncome ? p : peak),
          histSeries[0],
        )
      : null;
  const shiftPct =
    oldestPoint && ratio > 0
      ? Math.round((oldestPoint.priceToIncome / ratio) * 100)
      : null;
  const shiftNarrative = oldestPoint && shiftPct !== null
    ? interpolate(t.country.historyShiftTemplate, {
        startYear: oldestPoint.year,
        pct: shiftPct,
      })
    : "";

  const copy = SITE_COPY[locale];
  const ui = UI_COPY[locale];
  const fmt1 = (n: number): string => fmtNumber(locale, n, 1);
  const rankP = total > 1 ? ((total - rank) / (total - 1)) * 100 : 50;
  const basisCopy = BASIS_COPY[locale];
  const basis = basisLines(locale, country, (v) => formatCurrency(v, country.currency, locale), DATA_COPY[locale].rolledTo);
  const bodyText = interpolate(t.country.bodyTemplate, {
    country: localeName,
    price: formatCurrency(country.medianHomePrice, country.currency, locale),
    income: formatCurrency(country.medianHouseholdIncome, country.currency, locale),
    ratio: fmt1(ratio),
    rank: fmtNumber(locale, rank),
    total: fmtNumber(locale, total),
  });
  const pageUrl = `${SITE_URL}${localePath(locale, `/${getCountryByIso2(country.code)?.slug ?? ""}`)}`;

  return (
    <main className="text-base sm:text-[1.0625rem]">
      <section className="container-page pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-7">
            <p className="text-label mb-5 flex items-center gap-3 text-fg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element -- static flag SVG */}
              <img src={`/family/flags/${country.code.toLowerCase()}.svg`} alt="" width={28} height={28} className="size-7 rounded-full" />
              {localeName}
            </p>
            <h1
              className="font-display font-semibold leading-[1.04] tracking-tight text-fg text-balance text-[clamp(2.25rem,4.5vw+1rem,4.75rem)]"
              style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
            >
              {interpolate(t.country.headlineTemplate, { country: localeName, inCountry: getCountryByIso2(country.code)?.forms[locale].in ?? localeName })}
            </h1>
            <div className="mt-8">
              <BigNumber
                eyebrow={copy.countryEyebrow}
                value={`${fmt1(ratio)}\u00d7`}
                sentence={
                  <>
                    <span className="mr-2 inline-block rounded-full px-3 py-1 text-sm font-semibold text-white align-middle" style={{ background: verdict.color }}>
                      {verdict.label}
                    </span>
                    {bodyText}
                  </>
                }
                source={
                  <span className="flex flex-col gap-1">
                    <ProvenanceBadge dataset={country.priceDataset} label={t.country.statMedianHomeLabel} />
                    <ProvenanceBadge dataset={country.incomeDataset} label={t.country.statMedianIncomeLabel} />
                  </span>
                }
              />
            </div>
          </header>
          <div className="chart-reveal lg:col-span-5">
            <div className="rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
              <p className="text-label mb-4 text-fg-muted">{copy.rankEyebrow}</p>
              <RankStrip
                you={{ p: rankP, label: `${fmtNumber(locale, rank)}/${fmtNumber(locale, total)}` }}
                label={interpolate(copy.rankSentence, { country: localeName, rank: fmtNumber(locale, rank), total: fmtNumber(locale, total) })}
              />
              <div className="mt-2 flex justify-between text-xs text-fg-muted">
                <span>{copy.rankHigh}</span>
                <span>{copy.rankLow}</span>
              </div>
              <div className="mt-6">
                <CompareBars
                  rows={[
                    { label: localeName, value: ratio, display: `${fmt1(ratio)}\u00d7`, role: "you" },
                    { label: copy.shownAverage, value: GLOBAL_ANCHORS.panelAveragePriceToIncome, display: `${fmt1(GLOBAL_ANCHORS.panelAveragePriceToIncome)}\u00d7`, role: "ref" },
                    { label: copy.shownHistorical, value: GLOBAL_ANCHORS.panelHistoricalPriceToIncome, display: `${fmt1(GLOBAL_ANCHORS.panelHistoricalPriceToIncome)}\u00d7`, role: "other" },
                  ]}
                />
              </div>
              <div className="mt-6">
                <ShareSheet
                  url={pageUrl}
                  title={localeName}
                  text={interpolate(copy.shareHero, { country: localeName, value: formatCurrency(result.maxAffordableHomePrice, country.currency, locale) })}
                  imageUrl={`/og/${locale}/${country.code.toLowerCase()}.png`}
                  copy={ui}
                  variant="ghost"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="chart-reveal mt-12 grid gap-4 sm:grid-cols-3">
          <StatCard
            label={t.country.statMedianHomeLabel}
            value={formatCurrency(country.medianHomePrice, country.currency, locale)}
            sub={basis.price}
          />
          <StatCard
            label={t.country.statMedianIncomeLabel}
            value={formatCurrency(country.medianHouseholdIncome, country.currency, locale)}
            sub={basis.income}
          />
          <StatCard
            label={t.country.statMortgageLabel}
            value={fmtPercent(locale, country.mortgageRatePct, 2)}
            sub={interpolate(t.country.statMortgageSub, { pct: Math.round(country.minDownPaymentFraction * 100) })}
          />
        </div>

        <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-fg-muted" data-basis-note>
          <span className="font-semibold text-fg">{basisCopy.basisHeading}:</span>{" "}
          {basisCopy.priceLabel}: {basis.price}. {basisCopy.incomeLabel}: {basis.income}.{" "}
          {basisCopy.notLikeForLike}
        </p>

        {histSeries.length > 0 && oldestPoint && peakPoint && (
          <div className="chart-reveal mt-12 rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-fg sm:text-3xl mb-3">
              {interpolate(t.country.historyHeading, { country: localeName })}
            </h2>
            <p className="max-w-[68ch] text-fg-muted leading-relaxed">
              {interpolate(t.country.historyBodyTemplate, {
                peakValue: fmt1(peakPoint.priceToIncome),
                peakYear: peakPoint.year,
                todayValue: fmt1(ratio),
                shift: shiftNarrative,
                oecdStart: fmt1(OECD_AVERAGE[0].priceToIncome),
                oecdYear: OECD_AVERAGE[0].year,
                oecdToday: fmt1(OECD_AVERAGE[OECD_AVERAGE.length - 1].priceToIncome),
              })}
            </p>
            <HistoricalSparkline
              series={histSeries}
              ariaLabel={interpolate(copy.historyAria, { country: localeName })}
              currentRatio={ratio}
            />
          </div>
        )}
      </section>

      {country.code === "US" && <PullQuote {...QUOTES.us1949} sourceLabel={HOME_V2[locale].quoteSource} />}
      {country.code === "NL" && <DataCallout code="NL" locale={locale} kind="rose" countryName={localeName} source="CBS + Eurostat" />}

      <section className="container-page border-t border-hairline pb-24 pt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-fg sm:text-4xl mb-3">
            {interpolate(t.country.calculatorHeadingTemplate, { country: localeName })}
          </h2>
          <p className="text-lead mb-8 max-w-[60ch]">
            {interpolate(t.country.calculatorSubheadingTemplate, { country: localeName })}
          </p>
          <CalculatorShell eyebrow={`${ui.stepCountry} \u00b7 ${ui.stepAmount}`} privacy={ui.privacy}>
            <AffordabilityCalculator initialCountry={country.code} />
          </CalculatorShell>
        </div>
      </section>
    </main>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-lg border border-hairline bg-surface-raised p-6">
      <div className="text-label text-fg-muted">{label}</div>
      <div className="num font-display text-3xl font-semibold text-fg mt-2">
        {value}
      </div>
      <div className="text-sm text-fg-muted mt-1">{sub}</div>
    </div>
  );
}

function HistoricalSparkline({
  series,
  ariaLabel,
  currentRatio,
}: {
  series: ReadonlyArray<{ year: number; priceToIncome: number }>;
  ariaLabel: string;
  currentRatio: number;
}) {
  if (series.length === 0) return null;
  const W = 600;
  const H = 140;
  const PAD = { top: 8, right: 8, bottom: 18, left: 28 };

  const minYear = series[0].year;
  const maxYear = series[series.length - 1].year;
  const maxV = Math.max(...series.map((p) => p.priceToIncome), currentRatio);

  const xScale = (y: number) =>
    PAD.left + ((y - minYear) / (maxYear - minYear)) * (W - PAD.left - PAD.right);
  const yScale = (v: number) =>
    PAD.top + (1 - v / (maxV * 1.1)) * (H - PAD.top - PAD.bottom);

  const path = series
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(p.year)} ${yScale(p.priceToIncome)}`)
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto mt-4"
      role="img"
      aria-label={ariaLabel}
    >
      <line x1={PAD.left} x2={W - PAD.right} y1={H - PAD.bottom} y2={H - PAD.bottom} stroke="var(--hairline)" strokeWidth={1} />
      <text x={PAD.left} y={H - 4} fontSize="10" fill="var(--fg-muted)">{minYear}</text>
      <text x={W - PAD.right} y={H - 4} fontSize="10" textAnchor="end" fill="var(--fg-muted)">{maxYear}</text>
      <path d={path} fill="none" stroke="var(--accent)" strokeWidth={2} />
      <circle cx={xScale(series[series.length - 1].year)} cy={yScale(series[series.length - 1].priceToIncome)} r={4} fill="var(--accent)" stroke="var(--surface-raised)" strokeWidth={2} />
    </svg>
  );
}
