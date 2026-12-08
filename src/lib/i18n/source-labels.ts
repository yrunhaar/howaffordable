/** Localized descriptions of each data series on the methodology page; institution names stay in their original form. */
import type { LocaleCode } from "@family/i18n/locales";

type Key =
  | "lvl-us" | "lvl-gb" | "lvl-ie" | "lvl-nl" | "lvl-be" | "lvl-fi" | "lvl-pt" | "lvl-no" | "lvl-fr" | "lvl-dk" | "lvl-se" | "lvl-au"
  | "rate-se" | "rate-no" | "rate-au" | "rate-dk" | "inc-eurostat-nac" | "idx-oecd-hpi" | "inc-us-fred" | "inc-eurostat-ilc"
  | "inc-oecd-idd" | "rate-us" | "rate-ecb" | "rate-gb";

/** Institution part, with the "via" connector localized. */
const INST = (via: string): Readonly<Record<Key, string>> => ({
  "lvl-us": `US Census Bureau / HUD ${via} FRED`, "lvl-gb": "HM Land Registry, UK House Price Index", "lvl-ie": "CSO Ireland",
  "lvl-nl": "CBS Netherlands", "lvl-be": "Statbel", "lvl-fi": "Statistics Finland", "lvl-pt": "INE Portugal",
  "lvl-no": "Statistics Norway 06035", "lvl-fr": "DVF (Etalab / DGFiP)", "lvl-dk": "Statistics Denmark EJ131", "lvl-se": "SCB", "lvl-au": "ABS",
  "rate-se": "SCB", "rate-no": "Statistics Norway 10738", "rate-au": "RBA F6", "rate-dk": "Danmarks Nationalbank",
  "inc-eurostat-nac": "Eurostat EU-SILC", "idx-oecd-hpi": "OECD", "inc-us-fred": `US Census Bureau ${via} FRED`,
  "inc-eurostat-ilc": "Eurostat EU-SILC", "inc-oecd-idd": "OECD Income Distribution Database", "rate-us": `Freddie Mac PMMS ${via} FRED`,
  "rate-ecb": "ECB MIR", "rate-gb": "Bank of England",
});

const PHRASES: Readonly<Record<LocaleCode, { via: string; p: Readonly<Record<Key, string>> }>> = {
  en: { via: "via", p: {
    "lvl-us": "median sales price of new houses", "lvl-gb": "average price", "lvl-ie": "median price of market-based household purchases",
    "lvl-nl": "average price of existing dwellings", "lvl-be": "median price of houses with 2 or 3 fronts",
    "lvl-fi": "average price per m² of old dwellings in housing companies", "lvl-pt": "median price per m² of family housing sales to households",
    "lvl-no": "price per m² by dwelling type (annual)", "lvl-fr": "sales-weighted mean of département medians per m²",
    "lvl-dk": "average price of one-family houses", "lvl-se": "average purchase price of single-family houses", "lvl-au": "mean price of residential dwellings",
    "rate-se": "new and renegotiated housing loans to households", "rate-no": "new dwelling-secured repayment loans to households",
    "rate-au": "new owner-occupier loans funded in the month", "rate-dk": "new mortgage-bank loans to households",
    "inc-eurostat-nac": "median equivalised net income (national currency)", "idx-oecd-hpi": "analytical house price indices",
    "inc-us-fred": "median household income", "inc-eurostat-ilc": "median equivalised net income",
    "inc-oecd-idd": "median equivalised disposable income", "rate-us": "30-year fixed",
    "rate-ecb": "new house-purchase loans to households", "rate-gb": "quoted household mortgage rate",
  } },
  es: { via: "vía", p: {
    "lvl-us": "precio mediano de venta de viviendas nuevas", "lvl-gb": "precio medio", "lvl-ie": "precio mediano de compras de hogares a precio de mercado",
    "lvl-nl": "precio medio de viviendas existentes", "lvl-be": "precio mediano de casas con 2 o 3 fachadas",
    "lvl-fi": "precio medio por m² de viviendas antiguas en sociedades de vivienda", "lvl-pt": "precio mediano por m² de ventas de vivienda familiar a hogares",
    "lvl-no": "precio por m² según tipo de vivienda (anual)", "lvl-fr": "media ponderada por ventas de las medianas departamentales por m²",
    "lvl-dk": "precio medio de casas unifamiliares", "lvl-se": "precio medio de compra de casas unifamiliares", "lvl-au": "precio medio de viviendas residenciales",
    "rate-se": "préstamos de vivienda nuevos y renegociados a hogares", "rate-no": "nuevos préstamos de amortización con garantía hipotecaria a hogares",
    "rate-au": "nuevos préstamos a ocupantes propietarios concedidos en el mes", "rate-dk": "nuevos préstamos de bancos hipotecarios a hogares",
    "inc-eurostat-nac": "ingreso neto equivalente mediano (moneda nacional)", "idx-oecd-hpi": "índices analíticos de precios de la vivienda",
    "inc-us-fred": "ingreso mediano del hogar", "inc-eurostat-ilc": "ingreso neto equivalente mediano",
    "inc-oecd-idd": "ingreso disponible equivalente mediano", "rate-us": "tipo fijo a 30 años",
    "rate-ecb": "nuevos préstamos a hogares para compra de vivienda", "rate-gb": "tipo hipotecario cotizado para hogares",
  } },
  de: { via: "über", p: {
    "lvl-us": "Median-Verkaufspreis neuer Häuser", "lvl-gb": "Durchschnittspreis", "lvl-ie": "Medianpreis marktbasierter Käufe privater Haushalte",
    "lvl-nl": "Durchschnittspreis bestehender Wohnungen", "lvl-be": "Medianpreis von Häusern mit 2 oder 3 Fronten",
    "lvl-fi": "Durchschnittspreis pro m² älterer Wohnungen in Wohnungsgesellschaften", "lvl-pt": "Medianpreis pro m² beim Verkauf von Familienwohnraum an Haushalte",
    "lvl-no": "Preis pro m² nach Wohnungstyp (jährlich)", "lvl-fr": "umsatzgewichtetes Mittel der Département-Mediane pro m²",
    "lvl-dk": "Durchschnittspreis von Einfamilienhäusern", "lvl-se": "durchschnittlicher Kaufpreis von Einfamilienhäusern", "lvl-au": "Durchschnittspreis von Wohnimmobilien",
    "rate-se": "neue und neu verhandelte Wohnbaukredite an Haushalte", "rate-no": "neue durch Wohneigentum besicherte Tilgungsdarlehen an Haushalte",
    "rate-au": "im Monat ausgezahlte neue Kredite an Selbstnutzer", "rate-dk": "neue Kredite von Hypothekenbanken an Haushalte",
    "inc-eurostat-nac": "mediales Netto-Äquivalenzeinkommen (Landeswährung)", "idx-oecd-hpi": "analytische Wohnimmobilienpreisindizes",
    "inc-us-fred": "mediales Haushaltseinkommen", "inc-eurostat-ilc": "mediales Netto-Äquivalenzeinkommen",
    "inc-oecd-idd": "mediales verfügbares Äquivalenzeinkommen", "rate-us": "30 Jahre fest",
    "rate-ecb": "neue Wohnungsbaukredite an Haushalte", "rate-gb": "veröffentlichter Hypothekenzins für Haushalte",
  } },
  fr: { via: "via", p: {
    "lvl-us": "prix de vente médian des maisons neuves", "lvl-gb": "prix moyen", "lvl-ie": "prix médian des achats de ménages aux conditions de marché",
    "lvl-nl": "prix moyen des logements existants", "lvl-be": "prix médian des maisons à 2 ou 3 façades",
    "lvl-fi": "prix moyen au m² des logements anciens en sociétés d'habitation", "lvl-pt": "prix médian au m² des ventes de logements familiaux aux ménages",
    "lvl-no": "prix au m² par type de logement (annuel)", "lvl-fr": "moyenne pondérée par les ventes des médianes départementales au m²",
    "lvl-dk": "prix moyen des maisons individuelles", "lvl-se": "prix d'achat moyen des maisons individuelles", "lvl-au": "prix moyen des logements résidentiels",
    "rate-se": "prêts immobiliers nouveaux et renégociés aux ménages", "rate-no": "nouveaux prêts amortissables garantis par le logement aux ménages",
    "rate-au": "nouveaux prêts aux propriétaires-occupants versés dans le mois", "rate-dk": "nouveaux prêts des banques hypothécaires aux ménages",
    "inc-eurostat-nac": "revenu net équivalent médian (monnaie nationale)", "idx-oecd-hpi": "indices analytiques des prix des logements",
    "inc-us-fred": "revenu médian des ménages", "inc-eurostat-ilc": "revenu net équivalent médian",
    "inc-oecd-idd": "revenu disponible équivalent médian", "rate-us": "taux fixe à 30 ans",
    "rate-ecb": "nouveaux prêts aux ménages pour l'achat d'un logement", "rate-gb": "taux hypothécaire affiché pour les ménages",
  } },
  pt: { via: "via", p: {
    "lvl-us": "preço mediano de venda de casas novas", "lvl-gb": "preço médio", "lvl-ie": "preço mediano de compras de famílias a preços de mercado",
    "lvl-nl": "preço médio de habitações existentes", "lvl-be": "preço mediano de casas com 2 ou 3 frentes",
    "lvl-fi": "preço médio por m² de habitações antigas em sociedades habitacionais", "lvl-pt": "preço mediano por m² das vendas de habitação familiar a famílias",
    "lvl-no": "preço por m² por tipo de habitação (anual)", "lvl-fr": "média ponderada pelas vendas das medianas departamentais por m²",
    "lvl-dk": "preço médio de moradias unifamiliares", "lvl-se": "preço médio de compra de moradias unifamiliares", "lvl-au": "preço médio de habitações residenciais",
    "rate-se": "novos empréstimos à habitação e renegociados a famílias", "rate-no": "novos empréstimos amortizáveis com garantia imobiliária a famílias",
    "rate-au": "novos empréstimos a proprietários-ocupantes concedidos no mês", "rate-dk": "novos empréstimos de bancos hipotecários a famílias",
    "inc-eurostat-nac": "rendimento líquido equivalente mediano (moeda nacional)", "idx-oecd-hpi": "índices analíticos de preços da habitação",
    "inc-us-fred": "rendimento mediano das famílias", "inc-eurostat-ilc": "rendimento líquido equivalente mediano",
    "inc-oecd-idd": "rendimento disponível equivalente mediano", "rate-us": "taxa fixa a 30 anos",
    "rate-ecb": "novos empréstimos a famílias para compra de habitação", "rate-gb": "taxa de crédito à habitação divulgada para famílias",
  } },
  it: { via: "tramite", p: {
    "lvl-us": "prezzo mediano di vendita delle case nuove", "lvl-gb": "prezzo medio", "lvl-ie": "prezzo mediano degli acquisti delle famiglie a condizioni di mercato",
    "lvl-nl": "prezzo medio delle abitazioni esistenti", "lvl-be": "prezzo mediano delle case con 2 o 3 facciate",
    "lvl-fi": "prezzo medio al m² delle abitazioni usate nelle società immobiliari", "lvl-pt": "prezzo mediano al m² delle vendite di abitazioni familiari alle famiglie",
    "lvl-no": "prezzo al m² per tipo di abitazione (annuale)", "lvl-fr": "media ponderata sulle vendite delle mediane dipartimentali al m²",
    "lvl-dk": "prezzo medio delle case unifamiliari", "lvl-se": "prezzo medio di acquisto delle case unifamiliari", "lvl-au": "prezzo medio delle abitazioni residenziali",
    "rate-se": "mutui nuovi e rinegoziati alle famiglie", "rate-no": "nuovi prestiti ad ammortamento garantiti da abitazione alle famiglie",
    "rate-au": "nuovi prestiti ai proprietari-occupanti erogati nel mese", "rate-dk": "nuovi prestiti delle banche ipotecarie alle famiglie",
    "inc-eurostat-nac": "reddito netto equivalente mediano (valuta nazionale)", "idx-oecd-hpi": "indici analitici dei prezzi delle abitazioni",
    "inc-us-fred": "reddito mediano delle famiglie", "inc-eurostat-ilc": "reddito netto equivalente mediano",
    "inc-oecd-idd": "reddito disponibile equivalente mediano", "rate-us": "tasso fisso a 30 anni",
    "rate-ecb": "nuovi prestiti alle famiglie per l'acquisto di abitazioni", "rate-gb": "tasso ipotecario quotato per le famiglie",
  } },
  ja: { via: "経由", p: {
    "lvl-us": "新築住宅の販売価格中央値", "lvl-gb": "平均価格", "lvl-ie": "市場ベースの家計による購入価格の中央値",
    "lvl-nl": "既存住宅の平均価格", "lvl-be": "2面または3面接道の住宅の価格中央値",
    "lvl-fi": "住宅会社内の中古住宅の1m²当たり平均価格", "lvl-pt": "家計向け家族用住宅販売の1m²当たり価格中央値",
    "lvl-no": "住宅タイプ別の1m²当たり価格(年次)", "lvl-fr": "県別1m²当たり中央値の販売件数加重平均",
    "lvl-dk": "一戸建て住宅の平均価格", "lvl-se": "一戸建て住宅の平均購入価格", "lvl-au": "居住用住宅の平均価格",
    "rate-se": "家計向けの新規および条件変更後の住宅ローン", "rate-no": "家計向けの新規住宅担保返済型ローン",
    "rate-au": "当月に実行された自己居住者向け新規ローン", "rate-dk": "家計向けの抵当銀行の新規ローン",
    "inc-eurostat-nac": "等価可処分純所得の中央値(自国通貨)", "idx-oecd-hpi": "住宅価格分析指数",
    "inc-us-fred": "世帯所得の中央値", "inc-eurostat-ilc": "等価純所得の中央値",
    "inc-oecd-idd": "等価可処分所得の中央値", "rate-us": "30年固定",
    "rate-ecb": "家計向けの住宅購入用新規ローン", "rate-gb": "家計向け住宅ローンの提示金利",
  } },
  "zh-cn": { via: "经", p: {
    "lvl-us": "新建住宅销售价格中位数", "lvl-gb": "平均价格", "lvl-ie": "家庭按市场条件购房价格中位数",
    "lvl-nl": "现有住宅平均价格", "lvl-be": "两面或三面临街住宅价格中位数",
    "lvl-fi": "住房公司旧住宅每平方米平均价格", "lvl-pt": "向家庭销售的家庭住房每平方米价格中位数",
    "lvl-no": "按住宅类型划分的每平方米价格(年度)", "lvl-fr": "各省每平方米中位数的销售加权平均",
    "lvl-dk": "独户住宅平均价格", "lvl-se": "独户住宅平均购买价格", "lvl-au": "居住用房平均价格",
    "rate-se": "面向家庭的新增及重新协商住房贷款", "rate-no": "面向家庭的新增住房抵押还本贷款",
    "rate-au": "当月发放的自住业主新增贷款", "rate-dk": "面向家庭的抵押银行新增贷款",
    "inc-eurostat-nac": "等值净收入中位数(本国货币)", "idx-oecd-hpi": "住房价格分析指数",
    "inc-us-fred": "家庭收入中位数", "inc-eurostat-ilc": "等值净收入中位数",
    "inc-oecd-idd": "等值可支配收入中位数", "rate-us": "30年期固定利率",
    "rate-ecb": "面向家庭的购房新增贷款", "rate-gb": "面向家庭的住房抵押贷款报价利率",
  } },
};

/** Source label for a dataset id in `locale`, or undefined when the id is not a known series. */
export function sourceLabel(locale: LocaleCode, id: string): string | undefined {
  const { via, p } = PHRASES[locale];
  if (!(id in p)) return undefined;
  const key = id as Key;
  return `${INST(via)[key]}, ${p[key]}`;
}
