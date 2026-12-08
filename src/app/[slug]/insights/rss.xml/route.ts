import { buildInsightsRss } from "@family/insights/rss";
import { LOCALES, isLocaleCode } from "@family/i18n/locales";
import { SITE_URL } from "@/site.config";
import { INSIGHTS_HUB_COPY } from "@/lib/insights-hub";
import { insightLocales, insights } from "@/lib/insights";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const locales = insightLocales().filter((l) => l !== "en");
  return (locales.length > 0 ? locales : ["en"]).map((slug) => ({ slug }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  if (!isLocaleCode(slug) || slug === "en" || insights(slug).length === 0) return new Response("Not found", { status: 404 });
  const c = INSIGHTS_HUB_COPY[slug];
  // The family builder emits `${siteUrl}/insights/<slug>`; a locale prefix on siteUrl yields the localized URLs.
  const xml = buildInsightsRss({ siteUrl: `${SITE_URL}/${slug}`, title: c.title, description: c.description, language: LOCALES[slug].bcp47, posts: insights(slug) });
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
