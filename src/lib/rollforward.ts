/**
 * Anchor + roll-forward: the price LEVEL comes from a national statistics office
 * at its latest period; an official index moves it to the latest index period:
 *   level_now = anchor_level * index_now / index_at_anchor_period
 * If the index has no newer period than the anchor, the anchor is used as is.
 */

/** "2026-08" | "2026-07-01" | "2026-Q3" | "2026M08" -> "2026-Q3". */
export function toQuarter(period: string): string {
  const q = /^(\d{4})-?Q([1-4])$/.exec(period);
  if (q) return `${q[1]}-Q${q[2]}`;
  const m = /^(\d{4})(?:-|M)(\d{2})/.exec(period);
  if (!m) throw new Error(`bad period ${period}`);
  return `${m[1]}-Q${Math.ceil(Number(m[2]) / 3)}`;
}

/** Quarterly index values keyed "YYYY-Qn". */
export type QuarterIndex = Readonly<Record<string, number>>;

export interface RollResult {
  readonly value: number;
  readonly rolled: boolean;
  readonly factor: number;
  readonly fromQuarter: string;
  readonly toQuarter: string;
}

export function rollForward(anchor: number, anchorPeriod: string, index: QuarterIndex): RollResult {
  const from = toQuarter(anchorPeriod);
  const quarters = Object.keys(index).sort();
  const latest = quarters.at(-1);
  const idxAnchor = index[from];
  if (!latest || latest <= from || !idxAnchor || idxAnchor <= 0) {
    return { value: anchor, rolled: false, factor: 1, fromQuarter: from, toQuarter: from };
  }
  const factor = index[latest]! / idxAnchor;
  return { value: Math.round(anchor * factor), rolled: true, factor, fromQuarter: from, toQuarter: latest };
}

export interface RatioPoint { readonly year: number; readonly priceToIncome: number }

/**
 * Price-to-income history from the OECD price-to-income index (HPI_YDH), scaled so the
 * latest annual point equals `ratioNow` (anchored price / income).
 */
export function priceToIncomeHistory(
  ratioNow: number,
  ydhByYear: Readonly<Record<number, number>>,
  years: readonly number[] = [1990, 2000, 2010, 2015, 2020],
): readonly RatioPoint[] {
  const known = Object.keys(ydhByYear).map(Number).sort((a, b) => a - b);
  const last = known.at(-1);
  if (last === undefined || ratioNow <= 0) return [];
  const base = ydhByYear[last]!;
  const pts = [...new Set([...years, last])]
    .filter((y) => y in ydhByYear)
    .sort((a, b) => a - b)
    .map((year) => ({ year, priceToIncome: Math.round((ratioNow * ydhByYear[year]! / base) * 10) / 10 }));
  return pts;
}
