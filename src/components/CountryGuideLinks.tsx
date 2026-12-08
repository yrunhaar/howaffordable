import Link from "@family/ui/Link";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { GUIDE_LABELS } from "@family/guides/labels";
import { guides } from "@/lib/guides";

const PICKS = ["price-to-income-ratio", "how-much-house-can-i-afford", "how-mortgage-rates-change-affordability"] as const;

/** Links from English country pages to the guides (translated guides only). */
export default function CountryGuideLinks({ locale }: { readonly locale: LocaleCode }) {
  const picked = PICKS.flatMap((slug) => guides(locale).filter((g) => g.slug === slug));
  if (picked.length === 0) return null;
  return (
    <section className="max-w-3xl mx-auto px-4 pb-10" aria-labelledby="country-guides">
      <h2 id="country-guides" className="font-display text-xl font-bold mb-3 text-fg">{GUIDE_LABELS[locale].countryGuides}</h2>
      <ul className="space-y-2">
        {picked.map((g) => (
          <li key={g.slug}>
            <Link href={localePath(locale, `/guides/${g.slug}`)} className="text-accent-text hover:underline">{g.short}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
