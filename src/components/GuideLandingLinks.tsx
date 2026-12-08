import Link from "@family/ui/Link";
import { LANDING_DEFS, LANDING_SLUGS, type LandingSlug } from "@/lib/landings";
import { EN_A } from "@/lib/landing-copy/en-a";
import { EN_B } from "@/lib/landing-copy/en-b";
import { LOCAL_COPY } from "@/lib/landing-copy/local";
import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";

const HEADING: Readonly<Record<LocaleCode, string>> = {
  en: "Related questions", de: "Verwandte Fragen", es: "Preguntas relacionadas", fr: "Questions liées",
  it: "Domande correlate", pt: "Perguntas relacionadas", ja: "関連する質問", "zh-cn": "相关问题",
};

const EN = { ...EN_A, ...EN_B } as const;
const titleOf = (slug: LandingSlug, locale: LocaleCode): string => (locale === "en" ? EN[slug] : LOCAL_COPY[locale][slug]).title;

/** The landing pages that list this guide among their sources, so every guide links back to the questions it answers. */
export const landingsForGuide = (guide: string): readonly LandingSlug[] => LANDING_SLUGS.filter((s) => LANDING_DEFS[s].guides.includes(guide));

export default function GuideLandingLinks({ guide, locale }: { readonly guide: string; readonly locale: LocaleCode }) {
  const slugs = landingsForGuide(guide);
  if (slugs.length === 0) return null;
  return (
    <aside className="container-page mx-auto max-w-3xl pb-16" aria-labelledby="related-questions">
      <h2 id="related-questions" className="font-display mb-4 text-2xl font-semibold">{HEADING[locale]}</h2>
      <ul className="space-y-2">
        {slugs.map((s) => (
          <li key={s}><Link href={localePath(locale, `/${s}`)} className="text-accent-text underline underline-offset-2">{titleOf(s, locale)}</Link></li>
        ))}
      </ul>
    </aside>
  );
}
