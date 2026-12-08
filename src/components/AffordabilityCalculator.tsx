"use client";

import { useMemo, useState } from "react";
import { useDictionary, useLanguage } from "./LanguageProvider";
import {
  COUNTRIES,
  COUNTRY_CODES,
  type CountryCode,
  type CountryHousingData,
} from "@/data/housing-data";
import {
  computeAffordability,
  defaultInputs,
  type AffordabilityInputs,
  type AffordabilityResult,
} from "@/lib/affordability";
import { interpolate } from "@/lib/i18n";
import { formatCurrency } from "@/lib/format";
import { SITE_COPY } from "@/lib/i18n/site-copy";
import { fmtPercent } from "@family/lib/format";
import AffordabilityResultView from "./AffordabilityResultView";
import { presetInputs, type CalcPreset } from "@/lib/landing-preset";

interface Props {
  readonly initialCountry: CountryCode;
  /** Landing-page starting point (savings, debt, term, savings rate); the home page passes none. */
  readonly preset?: CalcPreset;
}

export default function AffordabilityCalculator({ initialCountry, preset }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const copy = SITE_COPY[locale];
  const [countryCode, setCountryCode] = useState<CountryCode>(initialCountry);
  const country: CountryHousingData = COUNTRIES[countryCode];
  const [inputs, setInputs] = useState<AffordabilityInputs>(() => (preset ? presetInputs(country, preset) : defaultInputs(country)));
  const [showResult, setShowResult] = useState(false);

  const result: AffordabilityResult = useMemo(() => computeAffordability(inputs, country), [inputs, country]);

  const onCountryChange = (code: string) => {
    if (code in COUNTRIES) {
      const next = code as CountryCode;
      setCountryCode(next);
      setInputs((prev) => (preset ? presetInputs(COUNTRIES[next], preset) : { ...prev, annualIncome: COUNTRIES[next].medianHouseholdIncome }));
    }
  };

  if (showResult) {
    return (
      <AffordabilityResultView
        country={country}
        inputs={inputs}
        result={result}
        onRecalculate={() => setShowResult(false)}
      />
    );
  }

  return (
    <section className="w-full">
      <div>
        <h2 className="font-display text-2xl font-semibold text-fg mb-2">{t.calculator.heading}</h2>
        <p className="text-fg-muted mb-6">{t.calculator.intro}</p>

        <CountrySelectMini value={countryCode} onChange={onCountryChange} label={t.home.chooseCountryLabel} />

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <NumberField
            label={`${t.calculator.incomeLabel} (${country.currency})`}
            help={t.calculator.incomeHelp}
            value={inputs.annualIncome}
            step={1000}
            onChange={(n) => setInputs({ ...inputs, annualIncome: n })}
          />
          <NumberField
            label={`${t.calculator.savingsLabel} (${country.currency})`}
            help={t.calculator.savingsHelp}
            value={inputs.savings}
            step={1000}
            onChange={(n) => setInputs({ ...inputs, savings: n })}
          />
          <NumberField
            label={`${t.calculator.debtLabel} (${country.currency}/${t.common.perMonth})`}
            help={t.calculator.debtHelp}
            value={inputs.monthlyDebt}
            step={50}
            onChange={(n) => setInputs({ ...inputs, monthlyDebt: n })}
          />
          <NumberField
            label={t.calculator.mortgageYearsLabel}
            value={inputs.mortgageYears}
            step={1}
            onChange={(n) => setInputs({ ...inputs, mortgageYears: Math.max(5, Math.min(50, n)) })}
          />
          <NumberField
            label={t.calculator.savingsRateLabel}
            help={t.calculator.savingsRateHelp}
            value={inputs.savingsRatePct}
            step={1}
            onChange={(n) => setInputs({ ...inputs, savingsRatePct: Math.max(0, Math.min(100, n)) })}
          />
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => setShowResult(true)}
            className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            {t.calculator.seeResults} →
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm text-fg-muted">
        {interpolate(copy.anchorLine, {
          price: formatCurrency(country.medianHomePrice, country.currency, locale),
          rate: fmtPercent(locale, country.mortgageRatePct, 2),
          down: fmtPercent(locale, country.minDownPaymentFraction * 100, 0),
        })}
      </p>
    </section>
  );
}

function CountrySelectMini({
  value,
  onChange,
  label,
}: {
  value: CountryCode;
  onChange: (code: string) => void;
  label: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-fg-muted mb-1">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-11 w-full rounded-sm border border-hairline-strong bg-surface px-3 text-fg"
      >
        {[...COUNTRY_CODES].sort((a, b) => COUNTRIES[a].name.localeCompare(COUNTRIES[b].name)).map((code) => (
          <option key={code} value={code}>
            {COUNTRIES[code].flag} {COUNTRIES[code].name}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberField({
  label,
  help,
  value,
  step,
  onChange,
}: {
  label: string;
  help?: string;
  value: number;
  step?: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-fg">{label}</span>
      {help && <span className="block text-xs text-fg-muted mt-0.5">{help}</span>}
      <input
        type="number"
        inputMode="numeric"
        min={0}
        step={step ?? 1}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const n = Number(e.target.value);
          onChange(Number.isFinite(n) ? n : 0);
        }}
        className="num mt-1 min-h-11 w-full rounded-sm border border-hairline-strong bg-surface px-3 text-fg"
      />
    </label>
  );
}
