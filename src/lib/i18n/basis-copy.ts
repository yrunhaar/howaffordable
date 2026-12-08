/**
 * Price and income basis shown next to every figure (not only on the methodology page).
 * Wording is deliberately neutral ("home price", "household income"): the generated data mixes
 * medians, means, new and existing homes, so each country states its own basis.
 */
import type { LocaleCode } from "@family/i18n/locales";
import { basisLabel } from "./data-copy";
import type { CountryHousingData } from "@/data/housing-data";

interface BasisCopy {
  readonly homePrice: string;
  readonly householdIncome: string;
  readonly country: string;
  readonly priceToIncome: string;
  readonly mortgageRate: string;
  readonly addCountry: string;
  readonly remove: string;
  readonly basisHeading: string;
  readonly priceLabel: string;
  readonly incomeLabel: string;
  readonly perM2: (value: string, area: number) => string;
  readonly rolled: (from: string, to: string) => string;
  readonly incomeEq: (year: number) => string;
  readonly incomeRaw: (year: number) => string;
  readonly uprated: (from: number, to: number) => string;
  readonly notLikeForLike: string;
  readonly compareIntro: string;
  readonly compareFoot: string;
  readonly teaserBadge: (n: number) => string;
  readonly teaserCaveat: string;
}

const en: BasisCopy = {
  homePrice: "Home price", householdIncome: "Household income", country: "Country", priceToIncome: "Price-to-income", mortgageRate: "Mortgage rate",
  addCountry: "+ Add country", remove: "Remove",
  basisHeading: "What these figures measure", priceLabel: "Price", incomeLabel: "Income",
  perM2: (v, a) => `${v} per m² × ${a} m² reference home`,
  rolled: (f, t) => `${f} rolled to ${t} with the OECD house price index`,
  incomeEq: (y) => `disposable income per equivalent adult, ×1.5 for a two-adult household (${y})`,
  incomeRaw: (y) => `pre-tax household money income, not equivalised (${y})`,
  uprated: (f, t) => `uprated from ${f} to ${t} with the official wage price index`,
  notLikeForLike: "Price and income bases differ by country (mean, median, new or existing homes; equivalised or pre-tax income), so ratios are indicative, not like-for-like.",
  compareIntro: "Pick countries side by side: home price, household income and the resulting price-to-income ratio, each with its basis.",
  compareFoot: "National figures, not city figures: capitals and big cities are typically well above their national level.",
  teaserBadge: (n) => `Derived from OECD house price index and national anchors, ${n} countries`,
  teaserCaveat: "Average of ratios whose price and income bases differ by country.",
};

const es: BasisCopy = {
  homePrice: "Precio de la vivienda", householdIncome: "Ingresos del hogar", country: "País", priceToIncome: "Precio-ingresos", mortgageRate: "Tipo hipotecario",
  addCountry: "+ Añadir país", remove: "Quitar",
  basisHeading: "Qué miden estas cifras", priceLabel: "Precio", incomeLabel: "Ingresos",
  perM2: (v, a) => `${v} por m² × ${a} m² de vivienda de referencia`,
  rolled: (f, t) => `${f} actualizado a ${t} con el índice de precios de la vivienda de la OCDE`,
  incomeEq: (y) => `renta disponible por adulto equivalente, ×1,5 para un hogar de dos adultos (${y})`,
  incomeRaw: (y) => `ingreso monetario del hogar antes de impuestos, sin equivalencia (${y})`,
  uprated: (f, t) => `actualizado de ${f} a ${t} con el índice oficial de precios salariales`,
  notLikeForLike: "Las bases de precio e ingreso difieren por país (media, mediana, vivienda nueva o usada; ingreso equivalente o antes de impuestos), por lo que las razones son orientativas, no comparables al detalle.",
  compareIntro: "Elige países lado a lado: precio de la vivienda, ingresos del hogar y la relación precio-ingresos resultante, cada uno con su base.",
  compareFoot: "Cifras nacionales, no de ciudades: las capitales y grandes ciudades suelen superar bastante el nivel nacional.",
  teaserBadge: (n) => `Derivado del índice de precios de la vivienda de la OCDE y anclajes nacionales, ${n} países`,
  teaserCaveat: "Promedio de razones cuyas bases de precio e ingreso difieren por país.",
};

const de: BasisCopy = {
  homePrice: "Wohnungspreis", householdIncome: "Haushaltseinkommen", country: "Land", priceToIncome: "Preis-Einkommen", mortgageRate: "Hypothekenzins",
  addCountry: "+ Land hinzufügen", remove: "Entfernen",
  basisHeading: "Was diese Zahlen messen", priceLabel: "Preis", incomeLabel: "Einkommen",
  perM2: (v, a) => `${v} je m² × ${a} m² Referenzwohnung`,
  rolled: (f, t) => `${f} mit dem OECD-Immobilienpreisindex auf ${t} fortgeschrieben`,
  incomeEq: (y) => `verfügbares Einkommen je Äquivalenzerwachsenem, ×1,5 für einen Zwei-Erwachsenen-Haushalt (${y})`,
  incomeRaw: (y) => `Haushaltsgeldeinkommen vor Steuern, nicht äquivalenzgewichtet (${y})`,
  uprated: (f, t) => `von ${f} auf ${t} mit dem amtlichen Lohnindex fortgeschrieben`,
  notLikeForLike: "Preis- und Einkommensbasis unterscheiden sich je Land (Mittelwert, Median, Neu- oder Bestandsimmobilien; äquivalenzgewichtet oder vor Steuern), die Verhältnisse sind daher Richtwerte und nicht direkt vergleichbar.",
  compareIntro: "Länder nebeneinander: Wohnungspreis, Haushaltseinkommen und das Preis-Einkommens-Verhältnis, jeweils mit ihrer Basis.",
  compareFoot: "Nationale Werte, keine Stadtwerte: Hauptstädte und Großstädte liegen meist deutlich über dem Landesniveau.",
  teaserBadge: (n) => `Abgeleitet aus OECD-Immobilienpreisindex und nationalen Ankerwerten, ${n} Länder`,
  teaserCaveat: "Durchschnitt von Verhältnissen, deren Preis- und Einkommensbasis je Land verschieden ist.",
};

const fr: BasisCopy = {
  homePrice: "Prix du logement", householdIncome: "Revenu du foyer", country: "Pays", priceToIncome: "Prix/revenu", mortgageRate: "Taux immobilier",
  addCountry: "+ Ajouter un pays", remove: "Retirer",
  basisHeading: "Ce que mesurent ces chiffres", priceLabel: "Prix", incomeLabel: "Revenu",
  perM2: (v, a) => `${v} par m² × ${a} m² de logement de référence`,
  rolled: (f, t) => `${f} actualisé à ${t} avec l'indice des prix des logements de l'OCDE`,
  incomeEq: (y) => `revenu disponible par adulte équivalent, ×1,5 pour un foyer de deux adultes (${y})`,
  incomeRaw: (y) => `revenu monétaire du foyer avant impôts, non équivalisé (${y})`,
  uprated: (f, t) => `revalorisé de ${f} à ${t} avec l'indice officiel des salaires`,
  notLikeForLike: "Les bases de prix et de revenu diffèrent selon le pays (moyenne, médiane, neuf ou ancien ; revenu équivalisé ou avant impôts) : les ratios sont indicatifs, pas strictement comparables.",
  compareIntro: "Comparez des pays côte à côte : prix du logement, revenu du foyer et ratio prix/revenu, chacun avec sa base.",
  compareFoot: "Chiffres nationaux, pas urbains : les capitales et grandes villes sont en général bien au-dessus du niveau national.",
  teaserBadge: (n) => `Dérivé de l'indice des prix des logements de l'OCDE et d'ancrages nationaux, ${n} pays`,
  teaserCaveat: "Moyenne de ratios dont les bases de prix et de revenu diffèrent selon le pays.",
};

const pt: BasisCopy = {
  homePrice: "Preço da casa", householdIncome: "Rendimento do agregado", country: "País", priceToIncome: "Preço/rendimento", mortgageRate: "Taxa do crédito",
  addCountry: "+ Adicionar país", remove: "Remover",
  basisHeading: "O que estes valores medem", priceLabel: "Preço", incomeLabel: "Rendimento",
  perM2: (v, a) => `${v} por m² × ${a} m² de casa de referência`,
  rolled: (f, t) => `${f} atualizado para ${t} com o índice de preços da habitação da OCDE`,
  incomeEq: (y) => `rendimento disponível por adulto equivalente, ×1,5 para um agregado de dois adultos (${y})`,
  incomeRaw: (y) => `rendimento monetário do agregado antes de impostos, sem equivalência (${y})`,
  uprated: (f, t) => `atualizado de ${f} para ${t} com o índice oficial de preços salariais`,
  notLikeForLike: "As bases de preço e rendimento diferem por país (média, mediana, casas novas ou usadas; rendimento equivalente ou antes de impostos), pelo que os rácios são indicativos, não rigorosamente comparáveis.",
  compareIntro: "Escolha países lado a lado: preço da casa, rendimento do agregado e o rácio preço/rendimento, cada um com a sua base.",
  compareFoot: "Valores nacionais, não de cidades: capitais e grandes cidades ficam, em regra, bem acima do nível nacional.",
  teaserBadge: (n) => `Derivado do índice de preços da habitação da OCDE e âncoras nacionais, ${n} países`,
  teaserCaveat: "Média de rácios cujas bases de preço e rendimento diferem por país.",
};

const it: BasisCopy = {
  homePrice: "Prezzo della casa", householdIncome: "Reddito familiare", country: "Paese", priceToIncome: "Prezzo/reddito", mortgageRate: "Tasso del mutuo",
  addCountry: "+ Aggiungi paese", remove: "Rimuovi",
  basisHeading: "Cosa misurano queste cifre", priceLabel: "Prezzo", incomeLabel: "Reddito",
  perM2: (v, a) => `${v} al m² × ${a} m² di casa di riferimento`,
  rolled: (f, t) => `${f} aggiornato a ${t} con l'indice dei prezzi delle abitazioni OCSE`,
  incomeEq: (y) => `reddito disponibile per adulto equivalente, ×1,5 per un nucleo di due adulti (${y})`,
  incomeRaw: (y) => `reddito monetario familiare al lordo delle imposte, non equivalente (${y})`,
  uprated: (f, t) => `rivalutato dal ${f} al ${t} con l'indice ufficiale dei salari`,
  notLikeForLike: "Le basi di prezzo e reddito differiscono per paese (media, mediana, case nuove o esistenti; reddito equivalente o lordo), quindi i rapporti sono indicativi, non perfettamente confrontabili.",
  compareIntro: "Scegli paesi affiancati: prezzo della casa, reddito familiare e rapporto prezzo/reddito, ciascuno con la sua base.",
  compareFoot: "Dati nazionali, non cittadini: capitali e grandi città sono in genere ben sopra il livello nazionale.",
  teaserBadge: (n) => `Derivato dall'indice dei prezzi delle abitazioni OCSE e da ancoraggi nazionali, ${n} paesi`,
  teaserCaveat: "Media di rapporti le cui basi di prezzo e reddito differiscono per paese.",
};

const ja: BasisCopy = {
  homePrice: "住宅価格", householdIncome: "世帯所得", country: "国", priceToIncome: "価格対所得比", mortgageRate: "住宅ローン金利",
  addCountry: "+ 国を追加", remove: "削除",
  basisHeading: "これらの数値が示すもの", priceLabel: "価格", incomeLabel: "所得",
  perM2: (v, a) => `1平方メートル当たり${v} × 基準住宅${a}平方メートル`,
  rolled: (f, t) => `${f}をOECD住宅価格指数で${t}に更新`,
  incomeEq: (y) => `等価成人1人当たり可処分所得、成人2人世帯は×1.5（${y}年）`,
  incomeRaw: (y) => `税引き前の世帯貨幣所得、等価調整なし（${y}年）`,
  uprated: (f, t) => `公式の賃金指数で${f}年から${t}年に更新`,
  notLikeForLike: "価格と所得の基準は国ごとに異なる（平均・中央値、新築・中古、等価・税引き前）ため、比率は目安であり厳密な比較ではありません。",
  compareIntro: "国を並べて比較します。住宅価格、世帯所得、価格対所得比を、それぞれの基準とともに表示します。",
  compareFoot: "都市ではなく全国の数値です。首都や大都市は通常、全国水準を大きく上回ります。",
  teaserBadge: (n) => `OECD住宅価格指数と各国の基準値から算出、${n}カ国`,
  teaserCaveat: "価格と所得の基準が国ごとに異なる比率の平均です。",
};

const zhCn: BasisCopy = {
  homePrice: "房价", householdIncome: "家庭收入", country: "国家", priceToIncome: "房价收入比", mortgageRate: "房贷利率",
  addCountry: "+ 添加国家", remove: "移除",
  basisHeading: "这些数字衡量什么", priceLabel: "价格", incomeLabel: "收入",
  perM2: (v, a) => `每平方米${v} × ${a}平方米参考住房`,
  rolled: (f, t) => `${f}按经合组织房价指数更新至${t}`,
  incomeEq: (y) => `每等价成年人可支配收入，两名成年人的家庭乘以1.5（${y}年）`,
  incomeRaw: (y) => `税前家庭货币收入，未做等价调整（${y}年）`,
  uprated: (f, t) => `按官方工资指数由${f}年更新至${t}年`,
  notLikeForLike: "各国的价格与收入口径不同（平均数或中位数、新房或二手房、等价或税前收入），因此比值仅供参考，并非严格可比。",
  compareIntro: "并排比较各国：房价、家庭收入以及由此得出的房价收入比，并注明各自口径。",
  compareFoot: "此为全国数据而非城市数据：首都和大城市通常明显高于全国水平。",
  teaserBadge: (n) => `由经合组织房价指数与各国基准值推算，共${n}国`,
  teaserCaveat: "各国价格与收入口径不同的比值的平均数。",
};

export const BASIS_COPY: Readonly<Record<LocaleCode, BasisCopy>> = { en, es, de, fr, pt, it, ja, "zh-cn": zhCn };

type BasisInput = Pick<CountryHousingData, "priceBasis" | "perM2" | "pricePeriod" | "currency" | "incomeYear" | "incomeEquivalised" | "incomeUprated">;

export interface BasisLines {
  readonly price: string;
  readonly income: string;
}

/** The price and income basis of one country as two localized lines. `fmt` formats a currency amount. */
export function basisLines(locale: LocaleCode, c: BasisInput, fmt: (v: number) => string, rolledTo?: (f: string, t: string) => string): BasisLines {
  const k = BASIS_COPY[locale];
  const parts = [basisLabel(locale, c.priceBasis)];
  if (c.perM2) parts.push(k.perM2(fmt(c.perM2.value), c.perM2.areaM2));
  const rolledMatch = / rolled to /.exec(c.pricePeriod);
  if (rolledMatch && rolledTo) {
    const [from, to] = c.pricePeriod.split(" rolled to ");
    parts.push(rolledTo(from, to));
  }
  const income = [c.incomeEquivalised ? k.incomeEq(c.incomeYear) : k.incomeRaw(c.incomeYear)];
  if (c.incomeUprated) income.push(k.uprated(c.incomeUprated.from, c.incomeUprated.to));
  return { price: parts.join("; "), income: income.join("; ") };
}
