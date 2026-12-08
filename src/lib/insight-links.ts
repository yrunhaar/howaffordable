/** Localized labels for an insight's "keep exploring" links (kept apart from landings.ts, which imports insights.ts). */
import type { CountryCode } from "@/data/housing-data";
import { getCountryBySlug } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { guides } from "@/lib/guides";
import { insights, LINK_LABELS } from "@/lib/insights";
import { nameIn } from "@/lib/landing-figures";
import { EN_A } from "@/lib/landing-copy/en-a";
import { EN_B } from "@/lib/landing-copy/en-b";
import { LOCAL_COPY } from "@/lib/landing-copy/local";
import { sectionCopy, type AnySection } from "@/lib/page-meta";

const EN = { ...EN_A, ...EN_B } as Readonly<Record<string, { readonly title: string } | undefined>>;
const SECTIONS: readonly string[] = ["methodology", "data", "changelog", "decades", "rent-vs-buy"];
const bare = (t: string): string => t.replace(/\s*\|.*$/, "");

/** Map every internal link an insight can carry to a label in `locale`; unknown links fall back to the English label. */
export function insightLinkLabels(locale: LocaleCode): Readonly<Record<string, string>> {
  if (locale === "en") return LINK_LABELS;
  const out: Record<string, string> = { ...LINK_LABELS };
  for (const raw of Object.keys(LINK_LABELS)) {
    const path = raw.replace(/^\//, "");
    const local = (LOCAL_COPY[locale] as Readonly<Record<string, { readonly title: string } | undefined>>)[path];
    if (raw.startsWith("/insights/")) {
      const p = insights(locale).find((x) => x.slug === path.slice("insights/".length));
      if (p) out[raw] = p.title;
    } else if (raw.startsWith("/guides/")) {
      const g = guides(locale).find((x) => x.slug === path.slice("guides/".length));
      if (g) out[raw] = g.title;
    } else if (SECTIONS.includes(path)) out[raw] = bare(sectionCopy(locale, path as AnySection).title);
    else if (local && EN[path]) out[raw] = bare(local.title);
    else {
      const c = getCountryBySlug(path);
      if (c) out[raw] = nameIn(c.iso2 as CountryCode, locale);
    }
  }
  return out;
}
