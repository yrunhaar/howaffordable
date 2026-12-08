import Link from "next/link";
import type { LocaleCode } from "@family/i18n/locales";
import { guides } from "@/lib/guides";

const PICKS = ["price-to-income-ratio", "how-much-house-can-i-afford", "how-mortgage-rates-change-affordability"] as const;

/** Links from English country pages to the guides (guides are English only, so other locales render nothing). */
export default function CountryGuideLinks({ locale }: { readonly locale: LocaleCode }) {
  if (locale !== "en") return null;
  const picked = PICKS.flatMap((slug) => guides().filter((g) => g.slug === slug));
  if (picked.length === 0) return null;
  return (
    <section className="max-w-3xl mx-auto px-4 pb-10" aria-labelledby="country-guides">
      <h2 id="country-guides" className="font-[family-name:var(--font-heading)] text-xl font-bold mb-3 text-text-primary">Guides</h2>
      <ul className="space-y-2">
        {picked.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="text-accent-periwinkle hover:underline">{g.short}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
