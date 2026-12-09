"use client";

import type { ReactNode } from "react";
import Link from "@family/ui/Link";
import { useDictionary, useLanguage } from "./LanguageProvider";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/data/housing-data";
import { FAQ } from "@/lib/i18n/content/faq";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import { HOME_BROADSHEET } from "@/lib/i18n/content/home-broadsheet";
import { QUOTES } from "@/lib/quotes";
import { UI_COPY } from "@family/i18n/ui-copy";
import { localizedCountryName, getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { fmtNumber } from "@family/lib/format";
import { Faq } from "@family/ui/Faq";
import { PullQuote } from "@family/ui/PullQuote";
import { Reveal } from "@family/ui/motion/Reveal";
import { HomeHero } from "@/components/home/HomeHero";
import { Chapter } from "@/components/home/Chapter";
import { BillionaireTeaser } from "@/components/home/BillionaireTeaser";

interface Props {
  readonly initialCountry: CountryCode;
  /** Forwarded by locale routes; the active locale comes from the URL inside `LanguageProvider`. */
  readonly initialLocale?: string;
  /** Server-rendered "explore by topic" links (guides and insights). */
  readonly topics?: ReactNode;
}

/** Broadsheet home: hero + sentence calculator, charts, pull quote, billionaire teaser, then short chapters. */
export default function HomeClient({ initialCountry, topics }: Props) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const v2 = HOME_V2[locale];
  const bs = HOME_BROADSHEET[locale];
  const faq = FAQ[locale];
  const ratioOf = (c: CountryCode): number => COUNTRIES[c].medianHomePrice / COUNTRIES[c].medianHouseholdIncome;
  const ranked = [...COUNTRY_CODES].sort((a, b) => ratioOf(b) - ratioOf(a));
  const countries = ranked.flatMap((code) => {
    const c = getCountryByIso2(code);
    return c ? [{ code, slug: c.slug, name: localizedCountryName(code, locale, COUNTRIES[code].name), ratio: ratioOf(code) }] : [];
  });

  return (
    <main id="main" className="flex-1">
      <HomeHero locale={locale} h1={t.home.headline} copy={bs} initialCountry={initialCountry} viewCountry={ui.viewCountry} />
      <div className="quote-long"><PullQuote {...QUOTES.udhr25} sourceLabel={v2.quoteSource} /></div>
      <BillionaireTeaser copy={bs} locale={locale} />

      <Chapter no="02" id="why" title={v2.purposeHeading}>
        <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{v2.purpose[0]}</p>
        <Link href={localePath(locale, "/about#what-we-believe")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {v2.aboutLink} →
        </Link>
      </Chapter>

      <Chapter no="03" title={ui.exploreCountries}>
        <ul className="grid gap-x-10 border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <li key={c.code} className="border-b border-hairline">
              <Link href={localePath(locale, `/${c.slug}`)} className="group flex items-baseline justify-between gap-4 py-4 no-underline">
                <span className="font-medium text-fg group-hover:text-accent-text">{c.name}</span>
                <span className="num font-display text-xl text-fg-muted">{fmtNumber(locale, c.ratio, 1)}{"×"}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={localePath(locale, "/compare")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {t.nav.compare} →
        </Link>
      </Chapter>

      {topics ? <Chapter no="04" title={ui.topics}>{topics}</Chapter> : null}

      <Chapter no={topics ? "05" : "04"} title={ui.faq}>
        <Reveal className="max-w-3xl">
          <Faq items={faq.entries.slice(0, 6).map((e) => ({ question: e.question, answer: e.answer.join(" ") }))} />
        </Reveal>
      </Chapter>
    </main>
  );
}
