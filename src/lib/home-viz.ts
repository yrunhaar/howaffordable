/** Pure helpers for the Broadsheet home: ratios, the budget bar and history look-ups. */

export interface HistoryPoint {
  readonly year: number;
  readonly priceToIncome: number;
}

/** Typical home price as years of the reader's take-home income (0 when income is not positive). */
export function yearsOfPay(price: number, income: number): number {
  return income > 0 && price > 0 ? Math.round((price / income) * 10) / 10 : 0;
}

/** Budget as a share of the price, clamped to 2..100 so the bar always shows. */
export function budgetFill(budget: number, price: number): number {
  if (price <= 0) return 100;
  return Math.min(100, Math.max(2, (budget / price) * 100));
}

/** How far the budget falls short of the price: whole percent, 0 when within reach. */
export function shortPercent(budget: number, price: number): number {
  if (price <= 0 || budget >= price) return 0;
  return Math.round((1 - budget / price) * 100);
}

/** Point of the series nearest to `year` (null for an empty series). */
export function nearestPoint(series: readonly HistoryPoint[], year: number): HistoryPoint | null {
  if (series.length === 0) return null;
  return series.reduce((best, p) => (Math.abs(p.year - year) < Math.abs(best.year - year) ? p : best));
}

/** Deposit the reader has covered, capped at the amount needed. */
export function depositCovered(savings: number, price: number, downFraction: number): { have: number; need: number } {
  const need = Math.max(0, price * downFraction);
  return { have: Math.min(Math.max(0, savings), need), need };
}

/** Round to the nearest thousand (default savings suggestion). */
export function roundThousand(n: number): number {
  return Math.round(n / 1000) * 1000;
}
