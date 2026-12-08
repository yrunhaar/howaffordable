"use client";

import type { ReactNode } from "react";
import Link from "@family/ui/Link";
import { useDictionary, useLanguage } from "./LanguageProvider";
import AffordabilityCalculator from "./AffordabilityCalculator";
import ProvenanceBadge from "./ProvenanceBadge";
import { BASIS_COPY } from "@/lib/i18n/basis-copy";
import { COUNTRIES, COUNTRY_CODES, GLOBAL_ANCHORS, type CountryCode } from "@/data/housing-data";
import { SITE_COPY } from "@/lib/i18n/site-copy";
import { interpolate } from "@/lib/i18n";
import { FAQ } from "@/lib/i18n/content/faq";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localizedCountryName, getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { CountryCard, CountryGrid } from "@family/ui/CountryCard";
import { Faq } from "@family/ui/Faq";
import { ChevronRight } from "@family/icons";
import { PurposeBlock } from "@family/ui/PurposeBlock";
import { PullQuote } from "@family/ui/PullQuote";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import { QUOTES } from "@/lib/quotes";

interface Props {
  readonly initialCountry: CountryCode;
  /** Forwarded by locale routes; the active locale comes from the URL inside `LanguageProvider`. */
  readonly initialLocale?: string;
  /** Server-rendered "explore by topic" cards. */
  readonly topics?: ReactNode;
}

const H2 = "font-display text-3xl font-semibold text-fg sm:text-4xl";

/** Home: editorial hero with the calculator as the hero object, a teaser stat, countries, topics and FAQ. */
export default function HomeClient({ initialCountry, topics }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const copy = SITE_COPY[locale];
  const faq = FAQ[locale];
  const ratioOf = (c: CountryCode): number => COUNTRIES[c].medianHomePrice / COUNTRIES[c].medianHouseholdIncome;
  const ranked = [...COUNTRY_CODES].sort((a, b) => ratioOf(a) - ratioOf(b));
  const mostAffordable = ranked[0];
  const leastAffordable = ranked[ranked.length - 1];
  const nameOf = (c: CountryCode): string => localizedCountryName(c, locale, COUNTRIES[c].name);
  const ratio = (n: number): string => fmtNumber(locale, n, 1);
  const v2 = HOME_V2[locale];

  return (
    <main className="text-base sm:text-[1.0625rem]">
      <section className="container-page pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-6">
            <p className="text-label mb-5 text-fg-muted">{copy.eyebrow}</p>
            <h1
              className="font-display font-semibold leading-[1.02] tracking-tight text-fg text-balance text-[clamp(2.5rem,5vw+1rem,5.5rem)]"
              style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
            >
              {t.home.headline}
            </h1>
            <p className="text-lead mt-6 max-w-[52ch]">{v2.heroValue}</p>
            <dl data-teaser className="mt-8 flex flex-col gap-1 border-l-2 border-accent pl-4">
              <dt className="text-label text-fg-muted">{copy.teaserEyebrow}</dt>
              <dd className="num font-display text-4xl font-semibold text-accent-text sm:text-5xl">{ratio(GLOBAL_ANCHORS.panelAveragePriceToIncome)}{"×"}</dd>
              <dd className="max-w-[44ch] text-base text-fg-muted">
                {interpolate(copy.teaserSentence, { ratio: ratio(GLOBAL_ANCHORS.panelAveragePriceToIncome) })}{" "}
                {interpolate(copy.teaserHistory, { ratio: ratio(GLOBAL_ANCHORS.panelHistoricalPriceToIncome) })}
              </dd>
            </dl>
            <div className="mt-4">
              <ProvenanceBadge dataset="idx-oecd-hpi" label={BASIS_COPY[locale].teaserBadge(COUNTRY_CODES.length)} />
              <p className="mt-2 max-w-[44ch] text-xs text-fg-muted">
                {BASIS_COPY[locale].teaserCaveat}{" "}
                <Link href={localePath(locale, "/methodology")} className="underline-offset-2 hover:underline">{copy.seeMethodology}</Link>
              </p>
            </div>
          </header>
          <div className="lg:col-span-6">
            <CalculatorShell eyebrow={ui.stepCountry + " · " + ui.stepAmount} privacy={ui.privacy}>
              <AffordabilityCalculator initialCountry={initialCountry} />
            </CalculatorShell>
            <p className="mt-4 text-sm text-fg-muted">
              {copy.dataLine}{" "}
              <Link href={localePath(locale, "/methodology")} className="font-medium text-accent-text underline-offset-2 hover:underline">
                {copy.seeMethodology}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <PurposeBlock
        id="why" heading={v2.purposeHeading} paragraphs={v2.purpose} learnHeading={v2.learnHeading} learn={v2.learn}
        footer={<Link href={localePath(locale, "/about#what-we-believe")} className="font-medium text-accent-text underline-offset-2 hover:underline">{v2.aboutLink}</Link>}
      />
      <PullQuote {...QUOTES.udhr25} sourceLabel={v2.quoteSource} />

      <section className="container-page border-t border-hairline py-16 sm:py-20">
        <h2 className={`${H2} mb-3`}>{ui.exploreCountries}</h2>
        <p className="mb-8 text-sm text-fg-muted">
          {copy.mostAffordable}: {nameOf(mostAffordable)} {ratio(ratioOf(mostAffordable))}{"×"} {"·"} {copy.mostUnaffordable}: {nameOf(leastAffordable)} {ratio(ratioOf(leastAffordable))}{"×"}
        </p>
        <CountryGrid label={ui.exploreCountries}>
          {ranked.slice().reverse().map((code) => {
            const c = getCountryByIso2(code);
            if (!c) return null;
            return (
              <CountryCard
                key={code}
                iso2={code}
                name={nameOf(code)}
                href={localePath(locale, `/${c.slug}`)}
                stat={`${ratio(ratioOf(code))}×`}
                context={copy.countryEyebrow}
                cta={ui.viewCountry}
              />
            );
          })}
        </CountryGrid>
        <Link href={localePath(locale, "/compare")} className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-text hover:underline">
          {t.nav.compare}
          <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </Link>
      </section>

      <PullQuote {...QUOTES.sdg111} sourceLabel={v2.quoteSource} />

      {topics ? (
        <section className="container-page border-t border-hairline py-16 sm:py-20">
          <h2 className={`${H2} mb-8`}>{ui.topics}</h2>
          {topics}
        </section>
      ) : null}

      <section className="container-page border-t border-hairline pb-24 pt-16 sm:pt-20">
        <div className="max-w-3xl">
          <h2 className={`${H2} mb-8`}>{ui.faq}</h2>
          <Faq items={faq.entries.slice(0, 6).map((e) => ({ question: e.question, answer: e.answer.join(" ") }))} />
        </div>
      </section>
    </main>
  );
}
