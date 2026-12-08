/**
 * After `next build` (static export in out/): write sitemaps, robots.txt, llms.txt,
 * family.json, data/status.json, changelog feed and the per-page OG PNGs.
 * Everything is derived from src/generated/routes.json.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/site.config";
import { SITES } from "@family/sites";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { METHOD_NOTES } from "@/lib/i18n/content/method-notes";
import { getCountryBySlug } from "@family/i18n/countries";
import { COUNTRIES } from "@/data/housing-data";
import { CATALOG, CHANGELOG } from "@/lib/catalog";
import { buildSitemapIndex, buildSitemaps } from "@family/seo/sitemap";
import { buildRobots } from "@family/seo/robots";
import { buildLlmsFull, buildLlmsTxt } from "@family/seo/llms";
import { buildStatus } from "@family/seo/catalog";
import { renderOgPng } from "@family/og/render";
import type { ManifestEntry } from "@family/seo/manifest";

const root = process.cwd();
const out = join(root, "out");
const entries = JSON.parse(readFileSync(join(root, "src/generated/routes.json"), "utf8")) as ManifestEntry[];
const write = (rel: string, data: string | Buffer) => {
  const p = join(out, rel);
  mkdirSync(join(p, ".."), { recursive: true });
  writeFileSync(p, data);
};
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const site = SITES.howaffordable;

// Sitemaps (index + per kind/locale), robots, llms.
rmSync(join(out, "sitemaps"), { recursive: true, force: true });
const files = buildSitemaps(SITE_URL, entries);
for (const f of files) write(`sitemaps/${f.name}`, f.xml);
write("sitemap.xml", buildSitemapIndex(SITE_URL, files));
write("robots.txt", buildRobots(SITE_URL));
const llmsInput = { name: site.brand, siteUrl: SITE_URL, summary: "Can you afford a home where you live? Median home price against household income, mortgage rates and years to save, from official statistics with sources and years on every figure.", entries };
write("llms.txt", buildLlmsTxt(llmsInput));
write("llms-full.txt", buildLlmsFull(llmsInput, [
  ...METHOD_NOTES.en.map((n) => ({ heading: n.heading, text: n.text })),
  { heading: "Sources", text: CATALOG.map((c) => `- ${c.citation} (${c.licence}; latest year ${c.latestYear}; updated ${c.updatedAt})`).join("\n") },
]));

// Machine-readable index for the sister sites and verify-deploy.
const countries = entries.filter((e) => e.kind === "country" && e.indexable).flatMap((e) => {
  const c = getCountryBySlug(e.key);
  const row = c ? COUNTRIES[c.iso2] : undefined;
  if (!c || !row) return [];
  const ratio = Math.round((row.medianHomePrice / row.medianHouseholdIncome) * 10) / 10;
  return [{ iso2: c.iso2, slug: c.slug, locales: e.locales, headline: { label: "Median home price to household income", value: ratio, unit: "x income", year: row.incomeYear } }];
});
write("family.json", JSON.stringify({ site: site.id, domain: site.domain, countries }));
write("data/status.json", JSON.stringify(buildStatus(CATALOG)));

// Changelog RSS.
const items = CHANGELOG.flatMap((mo) => mo.entries).map((e) => {
  const t = CATALOG.find((c) => c.id === e.dataset)?.title ?? e.dataset;
  return `<item><title>${esc(`${t}: ${e.kind} ${e.vintage_to}`)}</title><link>${SITE_URL}/data#${e.dataset}</link><guid isPermaLink="false">${esc(`${e.dataset}-${e.date}-${e.vintage_to}`)}</guid><pubDate>${new Date(`${e.date}T00:00:00Z`).toUTCString()}</pubDate></item>`;
}).join("");
write("changelog/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(DATA_PAGES.en.changelog.h1)}</title><link>${SITE_URL}/changelog</link><description>${esc(DATA_PAGES.en.changelog.description)}</description>${items}</channel></rss>\n`);

// OG images: English only (the card font has no CJK glyphs); every locale points at /og/en/.
async function renderOg(): Promise<number> {
  let n = 0;
  for (const e of entries.filter((x) => x.og === "own")) {
    let title = e.title.replace(/\s*\|.*$/, "").replace(/\.\s*How affordable\?$/i, "");
    let subtitle = e.description;
    if (e.kind === "country") {
      const c = getCountryBySlug(e.key);
      const row = c ? COUNTRIES[c.iso2] : undefined;
      title = c?.forms.en.name ?? title;
      subtitle = row
        ? `Home price ${(row.medianHomePrice / row.medianHouseholdIncome).toFixed(1)}x household income · mortgage rate ${row.mortgageRatePct.toFixed(1)}% · ${row.incomeYear}`
        : subtitle;
    }
    if (subtitle.length > 120) subtitle = `${subtitle.slice(0, 117).trimEnd()}...`;
    write(`og/en/${e.key}.png`, await renderOgPng({ brand: site.brand, domain: site.domain, title, subtitle, accent: "#7CAAF2" }));
    n++;
  }
  return n;
}

renderOg().then((n) => {
  console.log(`postbuild: ${files.length} sitemaps (${files.reduce((a, f) => a + f.urls, 0)} urls), ${countries.length} family countries, ${n} og images`);
});
