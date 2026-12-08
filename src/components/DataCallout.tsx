import type { CountryCode } from "@/data/housing-data";
import { HISTORICAL_PRICE_TO_INCOME } from "@/data/historical-affordability";
import { CALLOUTS } from "@/lib/i18n/callouts";
import { interpolate } from "@/lib/i18n";
import { fmtNumber } from "@family/lib/format";
import type { LocaleCode } from "@family/i18n/locales";

interface Props {
  readonly code: CountryCode;
  readonly locale: LocaleCode;
  readonly kind: "rose" | "fell";
  /** Source line, e.g. "CBS + Eurostat". */
  readonly source: string;
  readonly countryName: string;
}

/** A single data sentence computed from the generated price-to-income series (first vs latest year). */
export default function DataCallout({ code, locale, kind, source, countryName }: Props) {
  const series = HISTORICAL_PRICE_TO_INCOME[code] ?? [];
  const first = series[0];
  const last = series[series.length - 1];
  if (!first || !last || first.year === last.year) return null;
  const text = interpolate(CALLOUTS[locale][kind], {
    country: countryName,
    a: fmtNumber(locale, first.priceToIncome, 1), b: fmtNumber(locale, last.priceToIncome, 1),
    y1: String(first.year), y2: String(last.year),
  });
  return (
    <aside className="container-page mx-auto my-10 max-w-3xl rounded-lg border border-hairline bg-surface-raised p-6">
      <p className="font-display text-2xl leading-snug text-fg">{text}</p>
      <p className="mt-2 text-sm text-fg-muted">{source}</p>
    </aside>
  );
}
