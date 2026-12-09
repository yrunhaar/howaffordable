import Link from "@family/ui/Link";
import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";
import { guides } from "@/lib/guides";

/** "Explore by topic": one hairline row per guide. Server component; guides of the page locale only. */
export default function HomeTopics({ heading, locale = "en" }: { readonly heading?: string; readonly allLabel?: string; readonly locale?: LocaleCode }) {
  const all = guides(locale);
  if (all.length === 0) return null;
  return (
    <ul className="grid gap-x-10 border-t border-hairline sm:grid-cols-2 lg:grid-cols-3" data-topics aria-label={heading}>
      {all.map((g) => (
        <li key={g.slug} className="border-b border-hairline">
          <Link href={localePath(locale, `/guides/${g.slug}`)} className="group flex min-h-11 items-baseline justify-between gap-4 py-4 no-underline">
            <span className="font-display text-xl font-medium text-fg group-hover:text-accent-text">{g.title}</span>
            <span aria-hidden="true" className="text-fg-subtle">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
