/** howaffordable insights: the shared engine plus this site's chrome. English only. */
import { loadInsights, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import type { Metadata } from "next";

let cache: readonly Insight[] | undefined;
export function insights(): readonly Insight[] {
  cache ??= loadInsights(process.cwd());
  return cache;
}

export const INSIGHTS_HUB = {
  title: "Insights: housing prices, incomes and mortgage rates",
  description: "Data-driven reads on how affordable homes are, built on official statistics, with the source and year for every number.",
  intro: "Short, sourced reads on what homes cost relative to incomes and interest rates. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
} as const;

export const insightChrome: InsightChrome = {
  siteUrl: SITE_URL, brand: getDictionary("en").meta.siteName, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS.en,
};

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

export function insightMetadata(p: Insight): Metadata {
  const m = buildMetadata({ siteUrl: SITE_URL, brand: insightChrome.brand, locale: "en", defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description, ogImage: `/og/en/insights-${p.slug}.png`, locales: ["en"] });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(): Metadata {
  return buildMetadata({ siteUrl: SITE_URL, brand: insightChrome.brand, locale: "en", defaultPath: "/insights", title: INSIGHTS_HUB.title, description: INSIGHTS_HUB.description, ogImage: "/og/en/insights.png", locales: ["en"] });
}
