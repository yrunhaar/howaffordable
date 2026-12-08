/** Static, non-data attributes of the 12 target countries. Figures live in snapshots, never here. */
export interface CountryMeta {
  readonly currency: string;
  /** Plain-language basis of the price level, shown next to the figure. */
  readonly priceBasis: string;
  readonly levelDataset: string;
  readonly rateDataset: string;
  readonly incomeDataset: string;
  /** Eurostat/OECD give equivalised per-person income; the US series is already per household. */
  readonly incomeIsHousehold: boolean;
  /** Official wage index used to carry an older income level to the latest index year; disclosed on the page. */
  readonly incomeUprateDataset?: string;
  /** Minimum deposit used by the calculator: a model assumption, stated on the methodology page. */
  readonly minDownPaymentFraction: number;
  /** "per_m2": the source gives price per square metre; the dwelling price is that x REFERENCE_FLOOR_AREA_M2. */
  readonly priceUnit: "dwelling" | "per_m2";
}

export const TARGET_ISO2 = ["US", "GB", "IE", "NL", "FI", "SE", "AU", "FR", "BE", "PT", "NO", "LU", "DK"] as const;

/**
 * Reference floor area (m2) used to turn a price per m2 into a dwelling price. A disclosed, family-wide
 * assumption: no open national average-dwelling-size series exists with the same definition for every country.
 */
export const REFERENCE_FLOOR_AREA_M2 = 80;

/** OECD modified equivalence scale: a two-adult household counts as 1.5 consumption units. */
export const HOUSEHOLD_EQUIVALENCE = 1.5;

export const META: Readonly<Record<string, CountryMeta>> = {
  US: { currency: "USD", priceBasis: "median sales price of new houses sold", levelDataset: "lvl-us", rateDataset: "rate-us", incomeDataset: "inc-us-fred", incomeIsHousehold: true, minDownPaymentFraction: 0.05, priceUnit: "dwelling" },
  GB: { currency: "GBP", priceBasis: "average price, all dwellings", levelDataset: "lvl-gb", rateDataset: "rate-gb", incomeDataset: "inc-oecd-idd", incomeIsHousehold: false, minDownPaymentFraction: 0.05, priceUnit: "dwelling" },
  IE: { currency: "EUR", priceBasis: "median price of market-based household purchases", levelDataset: "lvl-ie", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1, priceUnit: "dwelling" },
  NL: { currency: "EUR", priceBasis: "average price of existing owner-occupied dwellings", levelDataset: "lvl-nl", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0, priceUnit: "dwelling" },
  BE: { currency: "EUR", priceBasis: "median price of houses with 2 or 3 fronts", levelDataset: "lvl-be", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1, priceUnit: "dwelling" },
  SE: { currency: "SEK", priceBasis: "average price of single-family houses", levelDataset: "lvl-se", rateDataset: "rate-se", incomeDataset: "inc-eurostat-nac", incomeIsHousehold: false, minDownPaymentFraction: 0.15, priceUnit: "dwelling" },
  AU: { currency: "AUD", priceBasis: "mean price of residential dwellings (stock)", levelDataset: "lvl-au", rateDataset: "rate-au", incomeDataset: "inc-oecd-idd", incomeUprateDataset: "inc-au-wpi", incomeIsHousehold: false, minDownPaymentFraction: 0.1, priceUnit: "dwelling" },
  FI: { currency: "EUR", priceBasis: "average price per m² of old dwellings in housing companies", levelDataset: "lvl-fi", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1, priceUnit: "per_m2" },
  FR: { currency: "EUR", priceBasis: "sales-weighted mean of département median prices per m² (DVF, Etalab; apartments and houses, 2021-2025)", levelDataset: "lvl-fr", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1, priceUnit: "per_m2" },
  PT: { currency: "EUR", priceBasis: "median price per m² of family housing sales to households", levelDataset: "lvl-pt", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.2, priceUnit: "per_m2" },
  NO: { currency: "NOK", priceBasis: "sales-weighted mean of price per m² across detached, row and multi-dwelling homes", levelDataset: "lvl-no", rateDataset: "rate-no", incomeDataset: "inc-eurostat-nac", incomeIsHousehold: false, minDownPaymentFraction: 0.15, priceUnit: "per_m2" },
  LU: { currency: "EUR", priceBasis: "asking price (Observatoire de l'Habitat)", levelDataset: "lvl-lu", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.2, priceUnit: "dwelling" },
  DK: { currency: "DKK", priceBasis: "average price of one-family houses", levelDataset: "lvl-dk", rateDataset: "rate-dk", incomeDataset: "inc-eurostat-nac", incomeIsHousehold: false, minDownPaymentFraction: 0.05, priceUnit: "dwelling" },
};
