/**
 * Country-level housing data, read from the generated pipeline output
 * (src/generated/housing.json, built from committed snapshots by `pnpm data:generate`).
 * Nothing here is hand-typed: price level = national anchor rolled forward with the OECD
 * house price index; income and mortgage rate from the sources named in the provenance.
 * A country exists here only when level, income and rate are all sourced.
 */
import generated from "@/generated/housing.json";
import { getCountryByIso2 } from "@family/i18n/countries";

const nameOf = (cc: string): string => getCountryByIso2(cc)?.forms.en.name ?? cc;

export type CountryCode = string;

interface GeneratedCountry {
  readonly code: string;
  readonly currency: string;
  readonly priceBasis: string;
  readonly minDownPaymentFraction: number;
  readonly price: { readonly anchor: number; readonly anchorPeriod: string; readonly value: number; readonly rolled: boolean; readonly fromQuarter: string; readonly toQuarter: string; readonly dataset: string };
  readonly income: { readonly value: number; readonly year: number; readonly equivalised: boolean; readonly source: number; readonly dataset: string; readonly uprated?: { readonly from: number; readonly to: number; readonly dataset: string } };
  readonly rate: { readonly pct: number; readonly period: string; readonly dataset: string };
  readonly history: readonly { readonly year: number; readonly priceToIncome: number }[];
  readonly perM2: { readonly value: number; readonly anchor: number; readonly anchorPeriod: string; readonly areaM2: number } | null;
  readonly m2PerYearIncome: number;
  readonly m2Basis: string;
}

export interface CountryHousingData {
  readonly code: CountryCode;
  readonly name: string;
  readonly flag: string;
  readonly currency: string;
  /** National price level, anchored to the statistics office and rolled forward with the index. */
  readonly medianHomePrice: number;
  /** Median household disposable income, local currency (see `incomeNote` for the basis). */
  readonly medianHouseholdIncome: number;
  /** Latest average mortgage rate, percent. */
  readonly mortgageRatePct: number;
  /** Deposit assumption of the calculator (a model parameter, stated on the methodology page). */
  readonly minDownPaymentFraction: number;
  /** Median monthly rent: null until a verified national rent level is added. */
  readonly medianRentMonthly: number | null;
  readonly anchorCity: string;
  readonly priceBasis: string;
  readonly pricePeriod: string;
  readonly priceDataset: string;
  readonly incomeYear: number;
  readonly incomeDataset: string;
  /** False when the source is household money income (US): not adjusted for household size. */
  readonly incomeEquivalised: boolean;
  /** Set when an older official income level is moved forward with an official wage index. */
  readonly incomeUprated: { readonly from: number; readonly to: number; readonly dataset: string } | null;
  readonly rateDataset: string;
  readonly ratePeriod: string;
  /** Source price per m2 and the reference floor area, for countries whose source gives price per m2 only. */
  readonly perM2: GeneratedCountry["perM2"];
  /** Square metres one year of median household income buys. */
  readonly m2PerYearIncome: number;
  readonly m2Basis: string;
}

const flag = (cc: string): string => String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

const build = (g: GeneratedCountry): CountryHousingData => ({
  code: g.code,
  name: nameOf(g.code),
  flag: flag(g.code),
  currency: g.currency,
  medianHomePrice: g.price.value,
  medianHouseholdIncome: g.income.value,
  mortgageRatePct: g.rate.pct,
  minDownPaymentFraction: g.minDownPaymentFraction,
  medianRentMonthly: null,
  anchorCity: nameOf(g.code),
  priceBasis: g.priceBasis,
  pricePeriod: g.price.rolled ? `${g.price.anchorPeriod} rolled to ${g.price.toQuarter}` : g.price.anchorPeriod,
  priceDataset: g.price.dataset,
  incomeYear: g.income.year,
  incomeDataset: g.income.dataset,
  incomeEquivalised: g.income.equivalised,
  incomeUprated: g.income.uprated ?? null,
  rateDataset: g.rate.dataset,
  ratePeriod: g.rate.period,
  perM2: g.perM2,
  m2PerYearIncome: g.m2PerYearIncome,
  m2Basis: g.m2Basis,
});

const rows = Object.values(generated.countries as unknown as Record<string, GeneratedCountry>);

export const COUNTRIES: Readonly<Record<CountryCode, CountryHousingData>> = Object.fromEntries(rows.map((g) => [g.code, build(g)]));
export const COUNTRY_CODES: readonly CountryCode[] = Object.keys(COUNTRIES);

/** Countries listed but not published yet, with what is still missing (for the methodology page). */
export const PENDING_COUNTRIES = generated.pending as Readonly<Record<string, readonly string[]>>;

const mean = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0) / Math.max(1, xs.length);

/** Reference lines computed from the published countries only (no external, unsourced benchmark). */
export const GLOBAL_ANCHORS = {
  /** Mean price-to-income of the countries shown. */
  panelAveragePriceToIncome: Math.round(mean(rows.map((g) => g.price.value / g.income.value)) * 10) / 10,
  /** Mean of the same countries' ratio over 1990-2010 (OECD price-to-income index scaled to today's anchor). */
  panelHistoricalPriceToIncome:
    Math.round(mean(rows.flatMap((g) => g.history.filter((p) => p.year >= 1990 && p.year <= 2010).map((p) => p.priceToIncome))) * 10) / 10,
} as const;

export function getCountry(code: string): CountryHousingData | null {
  return COUNTRIES[code] ?? null;
}

export function isCountryCode(code: string): code is CountryCode {
  return code in COUNTRIES;
}
