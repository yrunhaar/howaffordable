/** Localized copy for /rent-vs-buy. */
import type { LocaleCode } from "@family/i18n/locales";

export interface RentVsBuyCopy {
  readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
  readonly country: string; readonly rent: string; readonly price: string; readonly deposit: string; readonly term: string;
  readonly byDefault: string; readonly mortgageRate: string; readonly priceBadge: string;
  readonly loan: string; readonly payment: string; readonly priceToRent: string; readonly gap: string;
  readonly sourceLabel: string; readonly updatedLabel: string; readonly more: string; readonly less: string; readonly caveat: string;
}

export const RENT_VS_BUY: Readonly<Record<LocaleCode, RentVsBuyCopy>> = {
  en: {
    title: "Rent vs buy calculator", description: "Compare your own rent with the mortgage payment on a home at the official median price and mortgage rate.",
    h1: "Rent vs buy", intro: "Enter what you pay in rent. The home price and mortgage rate start from the official figures for the country you pick, and you can overwrite the price and the deposit. There is no built-in rent level: the comparison uses only your numbers.",
    country: "Country", rent: "Your monthly rent", price: "Home price", deposit: "Deposit %", term: "Mortgage term (years)", byDefault: "default",
    mortgageRate: "Mortgage rate", priceBadge: "Price", loan: "Loan", payment: "Monthly mortgage payment", priceToRent: "Price-to-annual-rent", gap: "Monthly payment minus your rent",
    sourceLabel: "Source", updatedLabel: "Updated",
    more: "more per month to buy", less: "less per month to buy", caveat: "Payments only: taxes, upkeep and fees are not included.",
  },
  es: {
    title: "Calculadora alquilar o comprar", description: "Compara tu alquiler con la cuota de la hipoteca de una vivienda al precio mediano y al tipo hipotecario oficiales.",
    h1: "Alquilar o comprar", intro: "Indica cuánto pagas de alquiler. El precio de la vivienda y el tipo hipotecario parten de las cifras oficiales del país que elijas, y puedes cambiar el precio y la entrada. No hay un nivel de alquiler incorporado: la comparación usa solo tus datos.",
    country: "País", rent: "Tu alquiler mensual", price: "Precio de la vivienda", deposit: "Entrada %", term: "Plazo de la hipoteca (años)", byDefault: "por defecto",
    mortgageRate: "Tipo hipotecario", priceBadge: "Precio", loan: "Préstamo", payment: "Cuota mensual de la hipoteca", priceToRent: "Precio sobre alquiler anual", gap: "Cuota mensual menos tu alquiler",
    sourceLabel: "Fuente", updatedLabel: "Actualizado",
    more: "más al mes para comprar", less: "menos al mes para comprar", caveat: "Solo cuotas: no incluye impuestos, mantenimiento ni gastos.",
  },
  de: {
    title: "Mieten oder kaufen: Rechner", description: "Vergleichen Sie Ihre Miete mit der Hypothekenrate für ein Haus zum offiziellen Medianpreis und Hypothekenzins.",
    h1: "Mieten oder kaufen", intro: "Geben Sie Ihre Miete ein. Kaufpreis und Hypothekenzins beginnen mit den offiziellen Werten des gewählten Landes, Preis und Anzahlung können Sie überschreiben. Es gibt kein eingebautes Mietniveau: Der Vergleich nutzt nur Ihre Zahlen.",
    country: "Land", rent: "Ihre Monatsmiete", price: "Kaufpreis", deposit: "Anzahlung %", term: "Laufzeit (Jahre)", byDefault: "Standard",
    mortgageRate: "Hypothekenzins", priceBadge: "Preis", loan: "Darlehen", payment: "Monatliche Hypothekenrate", priceToRent: "Preis zur Jahresmiete", gap: "Monatsrate minus Ihre Miete",
    sourceLabel: "Quelle", updatedLabel: "Aktualisiert",
    more: "mehr pro Monat beim Kauf", less: "weniger pro Monat beim Kauf", caveat: "Nur Zahlungen: Steuern, Instandhaltung und Gebühren sind nicht enthalten.",
  },
  fr: {
    title: "Calculateur louer ou acheter", description: "Comparez votre loyer à la mensualité d'un prêt pour un logement au prix médian et au taux hypothécaire officiels.",
    h1: "Louer ou acheter", intro: "Saisissez votre loyer. Le prix du logement et le taux partent des chiffres officiels du pays choisi, et vous pouvez modifier le prix et l'apport. Aucun niveau de loyer n'est intégré : la comparaison n'utilise que vos chiffres.",
    country: "Pays", rent: "Votre loyer mensuel", price: "Prix du logement", deposit: "Apport %", term: "Durée du prêt (années)", byDefault: "par défaut",
    mortgageRate: "Taux du prêt", priceBadge: "Prix", loan: "Prêt", payment: "Mensualité du prêt", priceToRent: "Prix sur loyer annuel", gap: "Mensualité moins votre loyer",
    sourceLabel: "Source", updatedLabel: "Mis à jour",
    more: "de plus par mois pour acheter", less: "de moins par mois pour acheter", caveat: "Mensualités seulement : impôts, entretien et frais non inclus.",
  },
  "zh-cn": {
    title: "租房还是买房计算器", description: "将你的房租与按官方房价中位数和按揭利率购房的月供进行比较。",
    h1: "租房还是买房", intro: "输入你的房租。房价和按揭利率默认取自所选国家的官方数据，你可以修改房价和首付。计算器没有内置租金水平，比较只使用你输入的数字。",
    country: "国家", rent: "你的月租金", price: "房价", deposit: "首付比例 %", term: "按揭期限（年）", byDefault: "默认",
    mortgageRate: "按揭利率", priceBadge: "房价", loan: "贷款额", payment: "每月按揭还款", priceToRent: "房价与年租金之比", gap: "月供减去你的房租",
    sourceLabel: "来源", updatedLabel: "更新于",
    more: "买房每月多支出", less: "买房每月少支出", caveat: "仅含还款：不包括税费、维护和其他费用。",
  },
  ja: {
    title: "賃貸か購入か 計算機", description: "あなたの家賃と、公的な価格中央値・住宅ローン金利で住宅を買った場合の月々の返済額を比べます。",
    h1: "賃貸か購入か", intro: "支払っている家賃を入力してください。住宅価格とローン金利は選んだ国の公的な数値から始まり、価格と頭金は書き換えられます。家賃水準は組み込まれておらず、比較にはあなたの数字だけを使います。",
    country: "国", rent: "月々の家賃", price: "住宅価格", deposit: "頭金 %", term: "返済期間（年）", byDefault: "初期値",
    mortgageRate: "住宅ローン金利", priceBadge: "価格", loan: "借入額", payment: "月々のローン返済額", priceToRent: "価格と年間家賃の比", gap: "月々の返済額から家賃を引いた額",
    sourceLabel: "出典", updatedLabel: "更新",
    more: "購入のほうが毎月多い", less: "購入のほうが毎月少ない", caveat: "返済額のみで、税金、維持費、手数料は含みません。",
  },
  pt: {
    title: "Calculadora arrendar ou comprar", description: "Compare a sua renda com a prestação de um crédito para uma casa ao preço mediano e à taxa de crédito oficiais.",
    h1: "Arrendar ou comprar", intro: "Indique quanto paga de renda. O preço da casa e a taxa do crédito partem dos valores oficiais do país escolhido, e pode alterar o preço e a entrada. Não há nível de renda incorporado: a comparação usa apenas os seus números.",
    country: "País", rent: "A sua renda mensal", price: "Preço da casa", deposit: "Entrada %", term: "Prazo do crédito (anos)", byDefault: "predefinição",
    mortgageRate: "Taxa do crédito", priceBadge: "Preço", loan: "Empréstimo", payment: "Prestação mensal do crédito", priceToRent: "Preço sobre renda anual", gap: "Prestação mensal menos a sua renda",
    sourceLabel: "Fonte", updatedLabel: "Atualizado",
    more: "a mais por mês para comprar", less: "a menos por mês para comprar", caveat: "Apenas prestações: impostos, manutenção e encargos não estão incluídos.",
  },
  it: {
    title: "Calcolatore affitto o acquisto", description: "Confronta il tuo affitto con la rata del mutuo per una casa al prezzo mediano e al tasso ufficiali.",
    h1: "Affitto o acquisto", intro: "Inserisci quanto paghi di affitto. Il prezzo della casa e il tasso del mutuo partono dai dati ufficiali del paese scelto, e puoi modificare prezzo e anticipo. Non c'è un livello di affitto predefinito: il confronto usa solo i tuoi numeri.",
    country: "Paese", rent: "Il tuo affitto mensile", price: "Prezzo della casa", deposit: "Anticipo %", term: "Durata del mutuo (anni)", byDefault: "predefinito",
    mortgageRate: "Tasso del mutuo", priceBadge: "Prezzo", loan: "Prestito", payment: "Rata mensile del mutuo", priceToRent: "Prezzo su affitto annuo", gap: "Rata mensile meno il tuo affitto",
    sourceLabel: "Fonte", updatedLabel: "Aggiornato",
    more: "in più al mese per comprare", less: "in meno al mese per comprare", caveat: "Solo rate: tasse, manutenzione e spese non sono incluse.",
  },
};
