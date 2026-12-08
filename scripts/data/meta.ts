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
  /** Minimum deposit used by the calculator: a model assumption, stated on the methodology page. */
  readonly minDownPaymentFraction: number;
}

export const TARGET_ISO2 = ["US", "GB", "IE", "NL", "FI", "SE", "AU", "FR", "BE", "PT", "NO", "LU"] as const;

/** OECD modified equivalence scale: a two-adult household counts as 1.5 consumption units. */
export const HOUSEHOLD_EQUIVALENCE = 1.5;

export const META: Readonly<Record<string, CountryMeta>> = {
  US: { currency: "USD", priceBasis: "median sales price of new houses sold", levelDataset: "lvl-us", rateDataset: "rate-us", incomeDataset: "inc-us-fred", incomeIsHousehold: true, minDownPaymentFraction: 0.05 },
  GB: { currency: "GBP", priceBasis: "average price, all dwellings", levelDataset: "lvl-gb", rateDataset: "rate-gb", incomeDataset: "inc-oecd-idd", incomeIsHousehold: false, minDownPaymentFraction: 0.05 },
  IE: { currency: "EUR", priceBasis: "median price of market-based household purchases", levelDataset: "lvl-ie", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1 },
  NL: { currency: "EUR", priceBasis: "average price of existing owner-occupied dwellings", levelDataset: "lvl-nl", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0 },
  BE: { currency: "EUR", priceBasis: "median price of houses with 2 or 3 fronts", levelDataset: "lvl-be", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1 },
  SE: { currency: "SEK", priceBasis: "average price of single-family houses", levelDataset: "lvl-se", rateDataset: "rate-se", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.15 },
  AU: { currency: "AUD", priceBasis: "mean price of residential dwellings (stock)", levelDataset: "lvl-au", rateDataset: "rate-au", incomeDataset: "inc-oecd-idd", incomeIsHousehold: false, minDownPaymentFraction: 0.1 },
  FI: { currency: "EUR", priceBasis: "price per square metre", levelDataset: "lvl-fi", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1 },
  FR: { currency: "EUR", priceBasis: "median price per square metre (DVF)", levelDataset: "lvl-fr", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.1 },
  PT: { currency: "EUR", priceBasis: "median price per square metre", levelDataset: "lvl-pt", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.2 },
  NO: { currency: "NOK", priceBasis: "price per square metre", levelDataset: "lvl-no", rateDataset: "rate-no", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.15 },
  LU: { currency: "EUR", priceBasis: "asking price (Observatoire de l'Habitat)", levelDataset: "lvl-lu", rateDataset: "rate-ecb", incomeDataset: "inc-eurostat-ilc", incomeIsHousehold: false, minDownPaymentFraction: 0.2 },
};
