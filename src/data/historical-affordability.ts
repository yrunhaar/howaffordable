/**
 * Price-to-income history per published country: today's anchored ratio (price level / income)
 * scaled by the OECD price-to-income index (HPI_YDH). Computed by the data pipeline.
 */
import generated from "@/generated/housing.json";
import type { CountryCode } from "./housing-data";

export interface HistoricalPoint {
  readonly year: number;
  readonly priceToIncome: number;
}

type Row = { readonly history: readonly HistoricalPoint[] };

export const HISTORICAL_PRICE_TO_INCOME: Partial<Record<CountryCode, readonly HistoricalPoint[]>> = Object.fromEntries(
  Object.entries(generated.countries as unknown as Record<string, Row>).map(([code, c]) => [code, c.history]),
);

/** Mean of the published countries per year (only years every country has). */
export const OECD_AVERAGE: readonly HistoricalPoint[] = (() => {
  const series = Object.values(HISTORICAL_PRICE_TO_INCOME).filter((s): s is readonly HistoricalPoint[] => !!s && s.length > 0);
  if (series.length === 0) return [];
  const years = series[0]!.map((p) => p.year).filter((y) => series.every((s) => s.some((p) => p.year === y)));
  return years.map((year) => ({
    year,
    priceToIncome: Math.round((series.reduce((s, ser) => s + ser.find((p) => p.year === year)!.priceToIncome, 0) / series.length) * 10) / 10,
  }));
})();
