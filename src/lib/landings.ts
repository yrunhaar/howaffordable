/** Intent landing pages: definitions, presets and the locale-aware builder. Copy lives in landing-copy/. */
import { fillWithCountries } from "@family/i18n/country-phrases";
import type { IntentLink, IntentSection } from "@family/ui/IntentLanding";
import type { FaqItem } from "@family/ui/Faq";
import { interpolate } from "@/lib/i18n";
import type { CalcPreset } from "@/lib/landing-preset";
import { CALCULATOR_DEFAULT, REFERENCE_COUNTRY, buildTable, figures, nameIn, rankedByRatio, type TableKind } from "@/lib/landing-figures";
import { EN_A } from "@/lib/landing-copy/en-a";
import { EN_B } from "@/lib/landing-copy/en-b";
import { LOCAL_COPY } from "@/lib/landing-copy/local";
import { LANDING_UI } from "@/lib/landing-copy/ui";
import type { LandingCopy, LandingSlug } from "@/lib/landing-copy/types";
import { insights, LINK_LABELS } from "@/lib/insights";
import { getCountryByIso2 } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";

interface Def {
  readonly preset: CalcPreset;
  readonly table: TableKind;
  readonly guides: readonly string[];
  readonly related: readonly LandingSlug[];
  readonly insights: readonly string[];
}

export const LANDING_DEFS: Readonly<Record<LandingSlug, Def>> = {
  "how-much-house-can-i-afford": { preset: {}, table: "borrow", guides: ["how-much-house-can-i-afford", "lending-limits-by-country"], related: ["mortgage-on-my-salary", "28-36-rule", "years-to-buy-a-house"], insights: ["one-point-of-interest"] },
  "mortgage-on-my-salary": { preset: {}, table: "borrow", guides: ["lending-limits-by-country", "how-mortgage-rates-change-affordability"], related: ["how-much-house-can-i-afford", "28-36-rule", "how-much-deposit-for-a-house"], insights: ["rates-this-month"] },
  "years-to-buy-a-house": { preset: {}, table: "history", guides: ["price-to-income-ratio", "why-house-prices-rose-faster-than-wages"], related: ["will-i-ever-afford-a-house", "most-affordable-countries-to-buy-a-house", "how-long-to-save-for-a-deposit"], insights: ["price-to-income-since-1990", "square-metres-per-salary"] },
  "will-i-ever-afford-a-house": { preset: { savingsRatePct: 10 }, table: "deposit", guides: ["why-house-prices-rose-faster-than-wages", "price-to-income-ratio"], related: ["how-long-to-save-for-a-deposit", "years-to-buy-a-house", "first-time-buyer-affordability"], insights: ["deposit-years", "finland-the-exception"] },
  "how-long-to-save-for-a-deposit": { preset: { savingsRatePct: 10 }, table: "deposit", guides: ["price-to-income-ratio"], related: ["how-much-deposit-for-a-house", "will-i-ever-afford-a-house", "first-time-buyer-affordability"], insights: ["deposit-years"] },
  "how-much-deposit-for-a-house": { preset: { savingsRatePct: 10 }, table: "deposit", guides: ["lending-limits-by-country", "how-much-house-can-i-afford"], related: ["how-long-to-save-for-a-deposit", "mortgage-on-my-salary", "first-time-buyer-affordability"], insights: ["deposit-years"] },
  "is-it-a-good-time-to-buy-a-house": { preset: {}, table: "burden", guides: ["how-mortgage-rates-change-affordability", "rent-vs-buy"], related: ["what-percentage-of-income-for-housing", "years-to-buy-a-house", "will-i-ever-afford-a-house"], insights: ["rates-this-month", "rent-or-buy-2027"] },
  "what-percentage-of-income-for-housing": { preset: {}, table: "burden", guides: ["how-much-house-can-i-afford", "rent-vs-buy"], related: ["28-36-rule", "is-it-a-good-time-to-buy-a-house", "mortgage-on-my-salary"], insights: ["one-point-of-interest"] },
  "28-36-rule": { preset: { debtOfMonthlyIncome: 0.05 }, table: "borrow", guides: ["how-much-house-can-i-afford", "lending-limits-by-country"], related: ["how-much-house-can-i-afford", "what-percentage-of-income-for-housing", "mortgage-on-my-salary"], insights: [] },
  "most-affordable-countries-to-buy-a-house": { preset: {}, table: "ratio", guides: ["price-to-income-ratio", "why-house-prices-rose-faster-than-wages"], related: ["years-to-buy-a-house", "will-i-ever-afford-a-house", "how-much-house-can-i-afford"], insights: ["price-to-income-since-1990"] },
  "first-time-buyer-affordability": { preset: { savingsOfIncome: 0.1, savingsRatePct: 10 }, table: "deposit", guides: ["how-much-house-can-i-afford", "lending-limits-by-country"], related: ["how-long-to-save-for-a-deposit", "how-much-deposit-for-a-house", "mortgage-on-my-salary"], insights: ["deposit-years"] },
};

export const LANDING_SLUGS = Object.keys(LANDING_DEFS) as readonly LandingSlug[];
export const isLandingSlug = (s: string): s is LandingSlug => s in LANDING_DEFS;
/** Bump by hand when copy changes materially. */
export const LANDINGS_UPDATED = "2026-12-08";

const EN: Readonly<Record<LandingSlug, LandingCopy>> = { ...EN_A, ...EN_B };

export interface Landing {
  readonly slug: LandingSlug;
  readonly locale: LocaleCode;
  readonly title: string;
  readonly seoTitle: string;
  readonly description: string;
  readonly answer: string;
  readonly sections: readonly IntentSection[];
  readonly faq: readonly FaqItem[];
  readonly related: readonly IntentLink[];
  readonly preset: CalcPreset;
  readonly country: string;
  readonly words: number;
  readonly updated: string;
}

const fill = (s: string, v: Readonly<Record<string, string>>): string => interpolate(s, v);
const countWords = (parts: readonly string[], locale: LocaleCode): number => {
  const text = parts.join(" ");
  return locale === "ja" || locale === "zh-cn" ? Math.round(text.replace(/\s/g, "").length / 2) : text.split(/\s+/).filter(Boolean).length;
};

export function buildLanding(slug: LandingSlug, locale: LocaleCode, guideTitle: (guide: string) => string | undefined): Landing {
  const def = LANDING_DEFS[slug];
  const ui = LANDING_UI[locale];
  const copy: LandingCopy = locale === "en" ? EN[slug] : LOCAL_COPY[locale][slug];
  const reference = REFERENCE_COUNTRY[locale];
  const country = reference ?? CALCULATOR_DEFAULT;
  const v = figures(country, locale, def.preset);
  const fill = (s: string, vars: Readonly<Record<string, string>>): string => fillWithCountries(s, locale, vars);
  const table = (kind: TableKind) => buildTable(kind, locale, def.preset, ui.table);
  const sections: IntentSection[] = copy.sections.map((s) => {
    const kind = s.table;
    return { heading: fill(s.heading, v), paragraphs: s.paragraphs.map((p) => fill(p, v)), ...(kind ? { table: table(kind) } : {}) };
  });
  const faq: FaqItem[] = copy.faq.map((f) => ({ question: fill(f.question, v), answer: fill(f.answer, v) }));
  const ref = reference ? getCountryByIso2(reference) : undefined;
  const best = rankedByRatio()[0];
  const bestSlug = getCountryByIso2(best)?.slug;
  const related: IntentLink[] = [
    { href: "/", label: ui.links.calculator },
    ...def.related.map((r) => ({ href: `/${r}`, label: (locale === "en" ? EN[r] : LOCAL_COPY[locale][r]).title })),
    ...def.guides.flatMap((g) => { const t = guideTitle(g); return t ? [{ href: `/guides/${g}`, label: t }] : []; }),
    ...(ref && reference ? [{ href: `/${ref.slug}`, label: nameIn(reference, locale) }] : []),
    ...(bestSlug && bestSlug !== ref?.slug ? [{ href: `/${bestSlug}`, label: nameIn(best, locale) }] : []),
    ...def.insights.flatMap((i) => {
      const label = locale === "en" ? LINK_LABELS[`/insights/${i}`] ?? i : insights(locale).find((p) => p.slug === i)?.title;
      return label ? [{ href: `/insights/${i}`, label }] : [];
    }),
    { href: "/methodology", label: ui.links.methodology },
    { href: "/data", label: ui.links.data },
    { href: "https://howpoorami.org", label: ui.links.sister, external: true },
  ];
  const words = countWords([copy.answer, ...sections.flatMap((s) => s.paragraphs), ...faq.flatMap((f) => [f.question, f.answer])], locale);
  return {
    slug, locale, title: fill(copy.title, v), seoTitle: fill(copy.seoTitle, v), description: fill(copy.description, v), answer: fill(copy.answer, v),
    sections, faq, related, preset: def.preset, country, words, updated: LANDINGS_UPDATED,
  };
}

export type { LandingSlug } from "@/lib/landing-copy/types";
