import { IntentLanding } from "@family/ui/IntentLanding";
import { PullQuote } from "@family/ui/PullQuote";
import type { LocaleCode } from "@family/i18n/locales";
import { SITE_URL } from "@/site.config";
import { buildLanding, type LandingSlug } from "@/lib/landings";
import { LANDING_UI } from "@/lib/landing-copy/ui";
import { getDictionary } from "@/lib/i18n";
import { guides } from "@/lib/guides";
import { QUOTES } from "@/lib/quotes";
import LandingCalculator from "@/components/LandingCalculator";

export function landingFor(slug: LandingSlug, locale: LocaleCode) {
  return buildLanding(slug, locale, (g) => guides(locale).find((x) => x.slug === g)?.title);
}

export default function LandingPage({ slug, locale }: { readonly slug: LandingSlug; readonly locale: LocaleCode }) {
  const l = landingFor(slug, locale);
  const ui = LANDING_UI[locale];
  return (
    <IntentLanding
      locale={locale} siteUrl={SITE_URL} path={`/${slug}`} brand={getDictionary(locale).meta.siteName} homeLabel={ui.homeLabel} title={l.title}
      description={l.description} category="FinanceApplication" answer={l.answer} calculator={<LandingCalculator country={l.country} preset={l.preset} />}
      sections={l.sections} faqHeading={ui.faqHeading} faq={l.faq} relatedHeading={ui.relatedHeading} related={l.related}
      footer={slug === "most-affordable-countries-to-buy-a-house" || slug === "first-time-buyer-affordability" ? <PullQuote {...QUOTES.sdg111} sourceLabel={locale === "en" ? "Source" : undefined} /> : undefined}
    />
  );
}
