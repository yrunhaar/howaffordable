/** Data-bound figures for landing copy: every number comes from the generated housing data and the calculator maths. */
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { HISTORICAL_PRICE_TO_INCOME } from "@/data/historical-affordability";
import { computeAffordability } from "@/lib/affordability";
import { formatCurrency } from "@/lib/format";
import { presetInputs, type CalcPreset } from "@/lib/landing-preset";
import { fmtNumber } from "@family/lib/format";
import { localizedCountryName } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";

export type Vars = Readonly<Record<string, string>>;

const ratioOf = (c: CountryCode): number => COUNTRIES[c].medianHomePrice / COUNTRIES[c].medianHouseholdIncome;
export const rankedByRatio = (): readonly CountryCode[] => [...COUNTRY_CODES].sort((a, b) => ratioOf(a) - ratioOf(b));
export const nameIn = (c: CountryCode, locale: LocaleCode): string => localizedCountryName(c, locale, COUNTRIES[c].name);

/**
 * The country a locale's landing copy refers to. Only where that country speaks the language and has
 * data (en, fr, pt). Other locales get country-neutral copy and a multi-country table.
 */
export const REFERENCE_COUNTRY: Readonly<Partial<Record<LocaleCode, CountryCode>>> = { en: "US", fr: "FR", pt: "PT" };
/** The country the embedded calculator opens on when a locale has no reference country (the user can switch). */
export const CALCULATOR_DEFAULT: CountryCode = "US";
/** Tokens that name one country's figures; country-neutral copy must not use them. */
export const COUNTRY_TOKENS = ["c", "price", "income", "rate", "ratio", "max", "dep", "depAmt", "years", "pay", "burden", "delta", "firstYear", "firstRatio", "lastYear", "lastRatio", "period", "tenth"] as const;

export function figures(code: CountryCode, locale: LocaleCode, preset: CalcPreset): Vars {
  const c = COUNTRIES[code];
  const inputs = presetInputs(c, preset);
  const r = computeAffordability(inputs, c);
  const plus = computeAffordability(inputs, { ...c, mortgageRatePct: c.mortgageRatePct + 1 });
  const money = (n: number) => formatCurrency(n, c.currency, locale);
  const ranked = rankedByRatio();
  const best = ranked[0];
  const worst = ranked[ranked.length - 1];
  const hist = HISTORICAL_PRICE_TO_INCOME[code] ?? [];
  const first = hist[0];
  const last = hist[hist.length - 1];
  const years = Number.isFinite(r.yearsToDownPayment) ? fmtNumber(locale, r.yearsToDownPayment, 1) : "—";
  return {
    c: nameIn(code, locale),
    price: money(c.medianHomePrice),
    income: money(c.medianHouseholdIncome),
    rate: `${fmtNumber(locale, c.mortgageRatePct, 2)}%`,
    ratio: fmtNumber(locale, ratioOf(code), 1),
    max: money(r.maxAffordableHomePrice),
    dep: `${fmtNumber(locale, c.minDownPaymentFraction * 100, 0)}%`,
    depAmt: money(c.medianHomePrice * c.minDownPaymentFraction),
    years,
    savePct: `${fmtNumber(locale, inputs.savingsRatePct, 0)}%`,
    pay: money(r.monthlyMortgage),
    burden: `${fmtNumber(locale, r.mortgageBurdenPct, 0)}%`,
    delta: money(Math.max(0, r.maxAffordableHomePrice - plus.maxAffordableHomePrice)),
    n: String(COUNTRY_CODES.length),
    best: nameIn(best, locale), bestRatio: fmtNumber(locale, ratioOf(best), 1),
    worst: nameIn(worst, locale), worstRatio: fmtNumber(locale, ratioOf(worst), 1),
    firstYear: first ? String(first.year) : "1990", firstRatio: first ? fmtNumber(locale, first.priceToIncome, 1) : "—",
    lastYear: last ? String(last.year) : "", lastRatio: last ? fmtNumber(locale, last.priceToIncome, 1) : "—",
    period: c.ratePeriod,
    tenth: fmtNumber(locale, (r.maxAffordableHomePrice / Math.max(1, c.medianHouseholdIncome)), 1),
  };
}

export type TableKind = "ratio" | "borrow" | "deposit" | "history" | "burden";

export interface TableLabels { readonly country: string; readonly price: string; readonly income: string; readonly years: string; readonly rate: string; readonly max: string; readonly dep: string; readonly depAmt: string; readonly save: string; readonly from: string; readonly now: string; readonly pay: string; readonly burden: string }

export function buildTable(kind: TableKind, locale: LocaleCode, preset: CalcPreset, l: TableLabels) {
  const codes = kind === "history" ? rankedByRatio().filter((c) => (HISTORICAL_PRICE_TO_INCOME[c] ?? []).length > 1) : rankedByRatio();
  const rows = codes.map((code) => {
    const c = COUNTRIES[code];
    const m = (n: number) => formatCurrency(n, c.currency, locale);
    const f = figures(code, locale, preset);
    const hist = HISTORICAL_PRICE_TO_INCOME[code] ?? [];
    if (kind === "ratio") return [f.c, m(c.medianHomePrice), m(c.medianHouseholdIncome), f.ratio];
    if (kind === "burden") return [f.c, f.rate, f.pay, f.burden];
    if (kind === "borrow") return [f.c, f.rate, f.max, f.dep];
    if (kind === "deposit") return [f.c, f.dep, f.depAmt, f.years];
    const a = hist[0]; const b = hist[hist.length - 1];
    return [f.c, `${a.year}: ${fmtNumber(locale, a.priceToIncome, 1)}`, `${b.year}: ${fmtNumber(locale, b.priceToIncome, 1)}`, fmtNumber(locale, b.priceToIncome - a.priceToIncome, 1)];
  });
  const head: Record<TableKind, readonly string[]> = {
    ratio: [l.country, l.price, l.income, l.years], borrow: [l.country, l.rate, l.max, l.dep],
    deposit: [l.country, l.dep, l.depAmt, l.save], burden: [l.country, l.rate, l.pay, l.burden], history: [l.country, l.from, l.now, "Δ"],
  };
  return { head: head[kind], rows };
}
