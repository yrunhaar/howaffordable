import type { MetricBounds } from "@family/data";

export interface DatasetSpec {
  readonly bounds: Record<string, MetricBounds>;
  readonly minRows: number;
  readonly minCountries: number;
}

const one = (metric: string, b: MetricBounds): DatasetSpec => ({ minRows: 1, minCountries: 1, bounds: { [metric]: b } });
const lvl = (min: number, max: number): DatasetSpec => one("price_level", { min, max });

export const SPECS: Readonly<Record<string, DatasetSpec>> = {
  "lvl-us": lvl(50_000, 2_000_000),
  "lvl-gb": lvl(50_000, 2_000_000),
  "lvl-ie": lvl(50_000, 3_000_000),
  "lvl-nl": lvl(50_000, 3_000_000),
  "lvl-se": lvl(500_000, 20_000_000),
  "lvl-au": lvl(200_000, 5_000_000),
  "lvl-be": lvl(50_000, 2_000_000),
  "lvl-fi": one("price_per_m2", { min: 500, max: 20_000 }),
  "lvl-pt": one("price_per_m2", { min: 300, max: 20_000 }),
  "lvl-fr": one("price_per_m2", { min: 500, max: 20_000 }),
  "lvl-no": one("price_per_m2", { min: 5_000, max: 200_000 }),
  "lvl-dk": lvl(500_000, 20_000_000),
  "rate-se": one("mortgage_rate", { min: 0, max: 20 }),
  "rate-no": one("mortgage_rate", { min: 0, max: 20 }),
  "rate-au": one("mortgage_rate", { min: 0, max: 20 }),
  "rate-dk": one("mortgage_rate", { min: 0, max: 20 }),
  "inc-au-wpi": { minRows: 5, minCountries: 1, bounds: { wage_index: { min: 50, max: 400 } } },
  "inc-eurostat-nac": { minRows: 3, minCountries: 3, bounds: { income_median_eq: { min: 10_000, max: 2_000_000 } } },
  "idx-oecd-hpi": {
    minRows: 500,
    minCountries: 10,
    bounds: Object.fromEntries(["hpi", "hpi_ydh", ...[1, 2, 3, 4].flatMap((q) => [`hpi_q${q}`, `hpi_ydh_q${q}`])].map((m) => [m, { min: 1, max: 1000 }])),
  },
  "inc-eurostat-ilc": { minRows: 5, minCountries: 5, bounds: { income_median_eq: { min: 3000, max: 100_000 } } },
  "inc-oecd-idd": { minRows: 1, minCountries: 1, bounds: { income_median_eq: { min: 3000, max: 200_000 } } },
  "inc-us-fred": one("income_median_household", { min: 20_000, max: 300_000 }),
  "rate-us": one("mortgage_rate", { min: 0.5, max: 20 }),
  "rate-ecb": { minRows: 3, minCountries: 3, bounds: { mortgage_rate: { min: 0, max: 20 } } },
  "rate-gb": one("mortgage_rate", { min: 0, max: 20 }),
};
