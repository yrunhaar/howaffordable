import Link from "@family/ui/Link";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { HOME_V2 } from "@/lib/i18n/home-v2";
import { LANDING_SLUGS } from "@/lib/landings";
import { EN_A } from "@/lib/landing-copy/en-a";
import { EN_B } from "@/lib/landing-copy/en-b";
import { LOCAL_COPY } from "@/lib/landing-copy/local";

/** "Other ways to ask": links to every intent landing page, in the reader's language. */
export default function HomeOtherWays({ locale }: { readonly locale: LocaleCode }) {
  const title = (slug: (typeof LANDING_SLUGS)[number]): string => (locale === "en" ? { ...EN_A, ...EN_B }[slug].title : LOCAL_COPY[locale][slug].title);
  return (
    <section className="mt-12" aria-label={HOME_V2[locale].otherWays}>
      <h3 className="font-display mb-4 text-2xl font-semibold text-fg">{HOME_V2[locale].otherWays}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LANDING_SLUGS.map((slug) => (
          <li key={slug} className="rounded-xl border border-hairline bg-surface-raised p-4">
            <Link href={localePath(locale, `/${slug}`)} className="font-medium hover:underline">{title(slug)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
