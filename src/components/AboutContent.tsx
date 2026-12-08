import { AboutPage, type AboutSection } from "@family/ui/AboutPage";
import type { LocaleCode } from "@family/i18n/locales";
import { SITE_URL, SITE_OG_IMAGE, publisher, REPO_URL } from "@/site.config";
import { ABOUT_COPY } from "@/lib/about-copy";
import { LANDING_UI } from "@/lib/landing-copy/ui";
import { getDictionary, interpolate } from "@/lib/i18n";

/** About page, one render path for all eight locales. The publisher string comes from site.config only. */
export default function AboutContent({ locale }: { readonly locale: LocaleCode }) {
  const c = ABOUT_COPY[locale];
  const v = { publisher, repo: REPO_URL };
  const fill = (s: string) => interpolate(s, v);
  const section = (id: string, [heading, paras]: readonly [string, readonly string[]], bullets = false): AboutSection => ({
    id, heading, ...(bullets ? { bullets: paras.map(fill) } : { paragraphs: paras.map(fill) }),
  });
  const sections: AboutSection[] = [
    section("mission", c.mission), section("what-we-believe", c.believe), section("who-is-behind-it", c.who), section("how-it-works", c.how),
    section("editorial-standards", c.editorial, true), section("sources", c.sources, true), section("corrections", c.corrections),
    section("independence", c.independence), section("privacy", c.privacy),
    { id: "cite", heading: c.cite, extra: <blockquote className="mt-3 border-l-2 border-hairline pl-4 text-fg/80">{fill(c.citeLine)}</blockquote> },
  ];
  return (
    <AboutPage
      locale={locale} siteUrl={SITE_URL} brand={getDictionary(locale).meta.siteName} homeLabel={LANDING_UI[locale].homeLabel} title={c.title}
      description={c.description} inShort={c.inShort} sections={sections} logo={`${SITE_URL}${SITE_OG_IMAGE}`}
      sameAs={[REPO_URL, "https://howpoorami.org", "https://howgreenami.org"]}
    />
  );
}
