/**
 * Generate src/generated/routes.json, the page manifest. Sitemaps, llms.txt,
 * OG rendering, IndexNow and family.json all read it; nothing else lists URLs.
 * Runs after data:generate (needs housing.json, published.json, catalog.json).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { router, SECTIONS } from "@/site.config";
import { getCountryBySlug } from "@family/i18n/countries";
import { LOCALE_CODES } from "@family/i18n/locales";
import { COUNTRIES } from "@/data/housing-data";
import { HISTORICAL_PRICE_TO_INCOME } from "@/data/historical-affordability";
import { CATALOG } from "@/lib/catalog";
import { sectionCopy, countryMetadata } from "@/lib/page-meta";
import { loadGuides } from "@family/guides/loader";
import { insightReviewed } from "@family/insights/loader";
import { insightLocales, insights } from "@/lib/insights";
import { LANDING_SLUGS, LANDINGS_UPDATED } from "@/lib/landings";
import { landingFor } from "@/components/LandingPage";
import { GUIDES_HUB } from "@/lib/guides-hub";
import { getDictionary } from "@/lib/i18n";
import { lastmodOf } from "@family/seo/sitemap";
import { assess, type QualityModel } from "@family/seo/quality";
import type { ManifestEntry } from "@family/seo/manifest";

/** Bump by hand when a template changes materially; never the build time. */
export const TEMPLATE_VERSION = "2026-12-08";

const updated = (ids: readonly string[]) => CATALOG.filter((c) => ids.includes(c.id)).map((c) => c.updatedAt);
const text = (v: unknown): string => (typeof v === "string" ? v : typeof v === "object" && v !== null && "absolute" in v ? String((v as { absolute: unknown }).absolute) : "");

const entries: ManifestEntry[] = [];
const home = getDictionary("en").meta;

entries.push({
  key: "home", kind: "core", path: "/", locales: LOCALE_CODES, indexable: true, lastmod: lastmodOf(updated(CATALOG.map((c) => c.id)), TEMPLATE_VERSION),
  og: "own", title: home.siteTitle, description: home.homeDescription, datasets: [], facts: 0, words: 0, links: 0,
});

for (const section of SECTIONS) {
  const copy = sectionCopy("en", section);
  const isData = section === "data" || section === "changelog" || section === "methodology";
  entries.push({
    key: section, kind: section === "data" ? "data" : section === "changelog" ? "changelog" : "core", path: `/${section}`,
    locales: LOCALE_CODES, indexable: true,
    lastmod: lastmodOf(isData ? CATALOG.map((c) => c.updatedAt) : [], TEMPLATE_VERSION),
    og: section === "data" ? "own" : "home", title: copy.title, description: copy.description, datasets: [], facts: 0, words: 0, links: 0,
  });
}

let thin = 0;
for (const slug of router.config.countrySlugs) {
  const country = getCountryBySlug(slug);
  const row = country ? COUNTRIES[country.iso2] : undefined;
  if (!country || !row) throw new Error(`routes: ${slug} has no housing data`);
  const years = HISTORICAL_PRICE_TO_INCOME[country.iso2]?.length ?? 0;
  const model: QualityModel = {
    // price, income, rate, ratio, deposit, years-of-income and the price/m2 figures where sourced
    facts: 6 + (row.perM2 ? 2 : 0), series: years >= 2 ? 1 : 0, hasComparison: years >= 2, sources: 3, links: 5, words: 320,
    nullHeadline: !Number.isFinite(row.medianHomePrice / row.medianHouseholdIncome), tier: "core",
  };
  const q = assess(model);
  if (!q.indexable) thin++;
  if (!q.emit) continue;
  const md = countryMetadata("en", slug);
  const ds = [row.priceDataset, row.incomeDataset, row.rateDataset];
  entries.push({
    key: slug, kind: "country", path: `/${slug}`, locales: LOCALE_CODES, indexable: q.indexable, lastmod: lastmodOf(updated(ds), TEMPLATE_VERSION),
    og: "own", title: text(md.title) || slug, description: String(md.description ?? ""), datasets: ds, facts: model.facts, words: model.words, links: model.links,
  });
}

const guideSets = LOCALE_CODES.map((locale) => ({ locale, list: loadGuides(process.cwd(), undefined, locale) })).filter((x) => x.list.length > 0);
const english = guideSets.find((x) => x.locale === "en")?.list ?? [];
if (english.length > 0) {
  entries.push({
    key: "guides", kind: "guides-hub", path: "/guides", locales: guideSets.map((x) => x.locale), indexable: true,
    lastmod: english.map((g) => g.reviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "own", title: GUIDES_HUB.en.title, description: GUIDES_HUB.en.description,
    datasets: [], facts: 0, words: 0, links: 0,
  });
  for (const g of english) {
    entries.push({
      key: `guides-${g.slug}`, kind: "guide", path: `/guides/${g.slug}`,
      locales: guideSets.filter((x) => x.list.some((t) => t.slug === g.slug)).map((x) => x.locale), indexable: true, lastmod: g.reviewed, og: "own",
      title: g.title, description: g.description, datasets: [], facts: 0, words: 0, links: g.related.length,
    });
  }
}

const insightPosts = insights("en");
if (insightPosts.length > 0) {
  entries.push({
    key: "insights", kind: "insights-hub", path: "/insights", locales: [...insightLocales()], indexable: true,
    lastmod: insightPosts.map(insightReviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "own", title: "Insights", description: "Data-driven reads on how affordable homes are, built on official statistics.",
    datasets: [], facts: 0, words: 0, links: insightPosts.length,
  });
  for (const p of insightPosts) {
    entries.push({
      key: `insights-${p.slug}`, kind: "insight", path: `/insights/${p.slug}`, locales: LOCALE_CODES.filter((l) => insights(l).some((t) => t.slug === p.slug)), indexable: true, lastmod: insightReviewed(p), og: "own",
      title: p.title, description: p.description, datasets: [], facts: 3, words: p.body.split(/\s+/).length, links: p.links.length,
    });
  }
}
for (const slug of LANDING_SLUGS) {
  const l = landingFor(slug, "en");
  entries.push({
    key: slug, kind: "landing", path: `/${slug}`, locales: LOCALE_CODES, indexable: true, lastmod: LANDINGS_UPDATED, og: "own",
    title: l.title, description: l.description, datasets: [], facts: 3, words: l.words, links: l.related.length,
  });
}

writeFileSync(join(process.cwd(), "src/generated/routes.json"), JSON.stringify(entries));
console.log(`routes: ${entries.length} entries (${entries.filter((e) => e.kind === "country").length} countries, ${thin} noindex)`);
