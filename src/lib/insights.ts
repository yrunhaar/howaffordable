/** howaffordable insights: the shared engine plus this site's chrome, for every locale. Translations live in content/insights/<locale>/ and inherit date, links and bindings from the English post. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { loadInsights, parseInsight, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import { INSIGHTS_HUB_COPY } from "@/lib/insights-hub";
import type { Metadata } from "next";

/** The In-short box renders plain text, so the markdown emphasis is dropped. */
const plain = (p: Insight): Insight => ({ ...p, inShort: p.inShort.replace(/\*\*/g, "") });

/** A translated post: its own slug, title, description and body, with every other field inherited from the English post. */
export function parseLocaleInsight(raw: string, base: Insight, locale: LocaleCode): Insight {
  const { data, content } = matter(raw);
  const inherited = { type: base.type, dataYear: base.dataYear, bindings: base.bindings, links: base.links, date: base.date, reviewed: base.reviewed, draft: base.draft };
  const merged = { ...Object.fromEntries(Object.entries(inherited).filter(([, v]) => v !== undefined)), ...data };
  return parseInsight(matter.stringify(content, merged), locale);
}

const cache = new Map<LocaleCode, readonly Insight[]>();
export function insights(locale: LocaleCode = "en"): readonly Insight[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const english = loadInsights(process.cwd()).map(plain);
  let loaded: readonly Insight[] = english;
  if (locale !== "en") {
    const dir = join(process.cwd(), "content", "insights", locale);
    loaded = !existsSync(dir) ? [] : readdirSync(dir).filter((f) => f.endsWith(".md")).flatMap((f) => {
      const base = english.find((e) => `${e.slug}.md` === f);
      if (!base) throw new Error(`insight ${locale}/${f}: no English original`);
      return [plain(parseLocaleInsight(readFileSync(join(dir, f), "utf8"), base, locale))];
    }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }
  cache.set(locale, loaded);
  return loaded;
}

/** Locales with at least one insight (English first). */
export const insightLocales = (): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).length > 0);
/** Locales in which `slug` exists. */
export const insightSlugLocales = (slug: string): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).some((p) => p.slug === slug));

export const INSIGHTS_HUB = INSIGHTS_HUB_COPY.en;

export function insightChromeFor(locale: LocaleCode = "en"): InsightChrome {
  return { siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteTitle, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS[locale] };
}
export const insightChrome: InsightChrome = insightChromeFor("en");

export const LINK_LABELS: Readonly<Record<string, string>> = {
  "/how-much-house-can-i-afford": "How much house can I afford?", "/mortgage-on-my-salary": "How much can I borrow on my salary?",
  "/years-to-buy-a-house": "How many years of income does a home cost?", "/will-i-ever-afford-a-house": "Will I ever afford a home?",
  "/rent-vs-buy": "Rent vs buy calculator", "/decades": "Prices vs incomes since 1990", "/methodology": "Methodology", "/changelog": "Changelog", "/data": "Data",
  "/australia": "Australia", "/finland": "Finland", "/netherlands": "Netherlands", "/united-states": "United States",
  "/guides/how-mortgage-rates-change-affordability": "Guide: how mortgage rates change affordability",
  "/guides/lending-limits-by-country": "Guide: lending limits by country", "/guides/price-to-income-ratio": "Guide: the price-to-income ratio",
  "/guides/rent-vs-buy": "Guide: rent vs buy", "/guides/why-house-prices-rose-faster-than-wages": "Guide: why house prices rose faster than wages",
  "/insights/deposit-years": "Insight: how long a deposit takes", "/insights/finland-the-exception": "Insight: why Finland got more affordable",
  "/insights/one-point-of-interest": "Insight: what one percentage point does", "/insights/price-to-income-since-1990": "Insight: from 4 years to nearly 10",
  "/insights/rates-this-month": "Insight: mortgage rates this month", "howpoorami.org/insights/who-owns-what": "howpoorami.org: who owns what",
};

export function insightMetadata(p: Insight, locale: LocaleCode = "en"): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: insightChromeFor(locale).brand, locale, defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description,
    ogImage: `/og/en/insights-${p.slug}.png`, locales: insightSlugLocales(p.slug),
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(locale: LocaleCode = "en"): Metadata {
  const c = INSIGHTS_HUB_COPY[locale];
  return buildMetadata({
    siteUrl: SITE_URL, brand: insightChromeFor(locale).brand, locale, defaultPath: "/insights", title: c.title, description: c.description,
    ogImage: "/og/en/insights.png", locales: insightLocales(),
  });
}
