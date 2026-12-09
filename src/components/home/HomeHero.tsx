"use client";

import { useId, useMemo, useState } from "react";
import Link from "@family/ui/Link";
import { CountUp } from "@family/ui/motion/CountUp";
import { RiseWords, toRiseWords } from "@family/ui/motion/RiseWords";
import { ChevronDown } from "@family/icons";
import { getCountryByIso2, localizedCountryName } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { HISTORICAL_PRICE_TO_INCOME } from "@/data/historical-affordability";
import { computeAffordability, defaultInputs } from "@/lib/affordability";
import { depositCovered, nearestPoint, roundThousand, shortPercent, yearsOfPay } from "@/lib/home-viz";
import { interpolate } from "@/lib/i18n";
import type { HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import { HousingBar } from "./HousingBar";
import { HomeCharts } from "./HomeCharts";

export interface HomeHeroProps {
  readonly locale: LocaleCode;
  readonly h1: string;
  readonly copy: HomeBroadsheetCopy;
  readonly initialCountry: CountryCode;
  readonly viewCountry: string;
}

/** The earlier reference point the quip compares with: the history point nearest to 1995. */
function thenYearOf(code: CountryCode): { year: number; value: number } {
  const p = nearestPoint(HISTORICAL_PRICE_TO_INCOME[code] ?? [], 1995);
  return { year: p?.year ?? 1995, value: p?.priceToIncome ?? 0 };
}
const countrySlug = (code: CountryCode): string => getCountryByIso2(code)?.slug ?? code.toLowerCase();

const FIELD = "mx-0.5 inline-flex items-baseline border-b-2 border-accent transition-colors focus-within:bg-accent-soft";

/** Hero (H1, one line, sentence calculator) + live result, then the tabbed charts fed by the same state. */
export function HomeHero({ locale, h1, copy, initialCountry, viewCountry }: HomeHeroProps) {
  const id = useId();
  const bcp47 = LOCALES[locale].bcp47;
  const [code, setCode] = useState<CountryCode>(COUNTRIES[initialCountry] ? initialCountry : COUNTRY_CODES[0]);
  const country = COUNTRIES[code];
  const [income, setIncome] = useState(country.medianHouseholdIncome);
  const [savings, setSavings] = useState(roundThousand(country.medianHouseholdIncome * 0.5));
  const [edited, setEdited] = useState(false);

  const name = localizedCountryName(code, locale, country.name);
  const options = useMemo(
    () => COUNTRY_CODES.map((c) => ({ code: c, name: localizedCountryName(c, locale, COUNTRIES[c].name) })).sort((a, b) => a.name.localeCompare(b.name, bcp47)),
    [locale, bcp47],
  );
  const money = useMemo(
    () => new Intl.NumberFormat(bcp47, { style: "currency", currency: country.currency, maximumFractionDigits: 0 }),
    [bcp47, country.currency],
  );
  const grouped = useMemo(() => new Intl.NumberFormat(bcp47, { maximumFractionDigits: 0 }), [bcp47]);
  const oneDecimal = useMemo(() => new Intl.NumberFormat(bcp47, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), [bcp47]);
  const symbol = useMemo(
    () => new Intl.NumberFormat(bcp47, { style: "currency", currency: country.currency, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")?.value ?? country.currency,
    [bcp47, country.currency],
  );

  const price = country.medianHomePrice;
  const ratio = yearsOfPay(price, income);
  const result = computeAffordability({ ...defaultInputs(country), annualIncome: income, savings }, country);
  const budget = result.maxAffordableHomePrice;
  const short = shortPercent(budget, price);
  const dep = depositCovered(savings, price, country.minDownPaymentFraction);
  const shortAmount = Math.max(0, price - budget);
  const fmt = (n: number) => money.format(n);

  const pickCountry = (next: CountryCode) => {
    const c = COUNTRIES[next];
    setCode(next);
    setIncome(c.medianHouseholdIncome);
    setSavings(roundThousand(c.medianHouseholdIncome * 0.5));
    setEdited(true);
  };
  const numeric = (v: string) => {
    const n = Number(v.replace(/[^0-9]/g, "").slice(0, 10));
    return Number.isFinite(n) ? n : 0;
  };
  const amountField = (key: string, label: string, value: number, set: (n: number) => void) => (
    <label htmlFor={`${id}-${key}`} className={FIELD}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="pl-0.5 font-sans text-[0.82em] font-semibold text-fg-subtle">{symbol}</span>
      <input
        id={`${id}-${key}`}
        inputMode="numeric"
        autoComplete="off"
        value={grouped.format(value)}
        style={{ width: `${Math.max(3, grouped.format(value).length) + 0.6}ch` }}
        onChange={(e) => {
          set(numeric(e.target.value));
          setEdited(true);
        }}
        className="num border-0 bg-transparent px-0.5 font-sans text-[0.82em] font-semibold text-fg outline-none"
      />
    </label>
  );

  return (
    <>
      <section className="container-page grid items-end gap-12 pb-24 pt-[clamp(48px,10vh,120px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <RiseWords words={toRiseWords(h1, copy.lens || undefined)} className="m-0 font-display text-hero font-medium leading-[0.94] text-balance" />
          <p className="mt-6 max-w-[34ch] text-lg leading-[1.45] text-fg-muted">{copy.sub}</p>
          <div className="mt-12 border-t-2 border-fg pt-6">
            <p className="m-0 max-w-[34ch] font-display text-xl leading-[2.1] [font-variation-settings:'opsz'_36]">
              {copy.pre} {amountField("inc", copy.incomeLabel, income, setIncome)} {copy.mid}{" "}
              {amountField("sav", copy.savingsLabel, savings, setSavings)} {copy.mid2}{" "}
              <label htmlFor={`${id}-cty`} className={`${FIELD} relative`}>
                <span className="sr-only">{copy.countryLabel}</span>
                <select
                  id={`${id}-cty`}
                  value={code}
                  onChange={(e) => pickCountry(e.target.value)}
                  className="max-w-[11em] cursor-pointer appearance-none border-0 bg-transparent px-0.5 pr-5 font-sans text-[0.82em] font-semibold text-fg outline-none"
                >
                  {options.map((o) => (
                    <option key={o.code} value={o.code} className="text-[#15171A]">{o.name}</option>
                  ))}
                </select>
                <ChevronDown size={14} strokeWidth={2} absoluteStrokeWidth aria-hidden="true" className="pointer-events-none absolute right-0.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
              </label>
              {copy.post}
            </p>
          </div>
        </div>
        <div className="border-t border-fg pt-4" aria-live="polite" data-result>
          <p className="m-0 text-xs font-medium text-fg-subtle">{copy.tag}</p>
          <p className="m-0 mt-6 flex items-baseline gap-2.5 text-accent-text">
            <CountUp
              value={ratio}
              format={(n) => oneDecimal.format(n)}
              className="num font-display text-[length:var(--text-num)] font-light leading-[0.9] tracking-[-0.04em] [font-variation-settings:'opsz'_72]"
            />
          </p>
          <p className="m-0 mt-2 max-w-[30ch] text-base font-medium leading-snug">{interpolate(copy.label, { country: name })}</p>
          {edited ? (
            <p key={short === 0 ? "ok" : "short"} className="fade-up m-0 mt-4 max-w-[34ch] border-l-[3px] border-accent pl-4 font-display text-lg italic leading-[1.35]">
              {short === 0
                ? copy.quipOk
                : interpolate(copy.quipShort, { x: fmt(shortAmount), year: String(thenYearOf(code).year), then: oneDecimal.format(thenYearOf(code).value) })}
            </p>
          ) : null}
          <HousingBar
            price={price}
            budget={budget}
            homeLabel={interpolate(copy.barHome, { x: fmt(price) })}
            youLabel={interpolate(copy.barYou, { x: fmt(budget) })}
            gapLabel={short === 0 ? copy.within : interpolate(copy.shortBy, { pct: String(short) })}
            depositLabel={interpolate(copy.deposit, { have: fmt(dep.have), need: fmt(dep.need) })}
          />
          <Link href={localePath(locale, `/${countrySlug(code)}`)} aria-label={`${viewCountry}: ${name}`} className="link-draw mt-6 inline-block text-sm font-semibold text-accent-text">
            {name} →
          </Link>
        </div>
      </section>
      <HomeCharts code={code} locale={locale} ratio={ratio} copy={copy} countryName={name} />
    </>
  );
}
