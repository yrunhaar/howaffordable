import type { LocaleCode } from "@family/i18n/locales";

type MetricId = "household_income" | "income_median_eq" | "mortgage_rate" | "price_index_rollforward" | "price_level" | "wage_index";

/** Localized plain-language description of what each catalog dataset measures (Dataset JSON-LD). */
export const METRIC_LABEL: Readonly<Record<LocaleCode, Readonly<Record<MetricId, string>>>> = {
  en: { household_income: "Household income", income_median_eq: "Equivalised median income", mortgage_rate: "Mortgage interest rate", price_index_rollforward: "House price index", price_level: "House price level", wage_index: "Wage index" },
  es: { household_income: "Ingresos del hogar", income_median_eq: "Ingreso mediano equivalente", mortgage_rate: "Tipo de interés hipotecario", price_index_rollforward: "Índice de precios de la vivienda", price_level: "Nivel de precios de la vivienda", wage_index: "Índice salarial" },
  de: { household_income: "Haushaltseinkommen", income_median_eq: "Äquivalenzmedianeinkommen", mortgage_rate: "Hypothekenzins", price_index_rollforward: "Immobilienpreisindex", price_level: "Immobilienpreisniveau", wage_index: "Lohnindex" },
  fr: { household_income: "Revenu des ménages", income_median_eq: "Revenu médian équivalent", mortgage_rate: "Taux d'intérêt hypothécaire", price_index_rollforward: "Indice des prix des logements", price_level: "Niveau des prix des logements", wage_index: "Indice des salaires" },
  "zh-cn": { household_income: "家庭收入", income_median_eq: "等值收入中位数", mortgage_rate: "抵押贷款利率", price_index_rollforward: "房价指数", price_level: "房价水平", wage_index: "工资指数" },
  ja: { household_income: "世帯所得", income_median_eq: "等価所得の中央値", mortgage_rate: "住宅ローン金利", price_index_rollforward: "住宅価格指数", price_level: "住宅価格水準", wage_index: "賃金指数" },
  pt: { household_income: "Rendimento do agregado", income_median_eq: "Rendimento mediano equivalente", mortgage_rate: "Taxa de juro do crédito à habitação", price_index_rollforward: "Índice de preços da habitação", price_level: "Nível de preços da habitação", wage_index: "Índice salarial" },
  it: { household_income: "Reddito delle famiglie", income_median_eq: "Reddito mediano equivalente", mortgage_rate: "Tasso di interesse sui mutui", price_index_rollforward: "Indice dei prezzi delle abitazioni", price_level: "Livello dei prezzi delle abitazioni", wage_index: "Indice salariale" },
};

const COUNTRY_DESC: Readonly<Record<LocaleCode, (metric: string, country: string, year: number) => string>> = {
  en: (m, c, y) => `${m}: housing price level in ${c}, latest year ${y}.`,
  es: (m, c, y) => `${m}: nivel de precios de la vivienda ${c}, último año ${y}.`,
  de: (m, c, y) => `${m}: Immobilienpreisniveau ${c}, letztes Jahr ${y}.`,
  fr: (m, c, y) => `${m} : niveau des prix des logements ${c}, dernière année ${y}.`,
  "zh-cn": (m, c, y) => `${m}：${c}的住房价格水平，最新年份 ${y}。`,
  ja: (m, c, y) => `${m}：${c}の住宅価格水準、最新年 ${y}。`,
  pt: (m, c, y) => `${m}: nível de preços da habitação ${c}, último ano ${y}.`,
  it: (m, c, y) => `${m}: livello dei prezzi delle abitazioni ${c}, ultimo anno ${y}.`,
};

export function metricLabel(locale: LocaleCode, metric: string): string {
  return (METRIC_LABEL[locale] as Record<string, string>)[metric] ?? metric;
}

export function countryDatasetDescription(locale: LocaleCode, metric: string, country: string, year: number): string {
  // `country` is the full phrase ("en France") for es/de/fr/pt/it, the plain name elsewhere.
  return COUNTRY_DESC[locale](metricLabel(locale, metric), country, year);
}
