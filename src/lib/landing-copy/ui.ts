import type { LocaleCode } from "@family/i18n/locales";
import type { TableLabels } from "@/lib/landing-figures";

export interface LandingUi {
  readonly homeLabel: string;
  readonly faqHeading: string;
  readonly relatedHeading: string;
  readonly sourceLine: string;
  readonly links: { readonly calculator: string; readonly methodology: string; readonly data: string; readonly sister: string };
  readonly table: TableLabels;
}

export const LANDING_UI: Readonly<Record<LocaleCode, LandingUi>> = {
  en: {
    homeLabel: "Home", faqHeading: "Frequently asked questions", relatedHeading: "Keep exploring", sourceLine: "Sources",
    links: { calculator: "The full affordability calculator", methodology: "How we measure affordability", data: "Data and sources", sister: "howpoorami.org: where does your income rank?" },
    table: { country: "Country", price: "Typical home price", income: "Median household income", years: "Years of income", rate: "Mortgage rate", max: "Max price at median income", dep: "Minimum deposit", depAmt: "Deposit on typical home", save: "Years to save", from: "First year", now: "Latest year", pay: "Monthly payment", burden: "Share of income" },
  },
  de: {
    homeLabel: "Startseite", faqHeading: "Häufige Fragen", relatedHeading: "Weiterlesen", sourceLine: "Quellen",
    links: { calculator: "Der vollständige Erschwinglichkeitsrechner", methodology: "So messen wir Erschwinglichkeit", data: "Daten und Quellen", sister: "howpoorami.org: Wo liegt Ihr Einkommen?" },
    table: { country: "Land", price: "Typischer Hauspreis", income: "Mittleres Haushaltseinkommen", years: "Jahreseinkommen", rate: "Hypothekenzins", max: "Höchstpreis bei mittlerem Einkommen", dep: "Mindestanzahlung", depAmt: "Anzahlung für typisches Haus", save: "Jahre zum Sparen", from: "Erstes Jahr", now: "Letztes Jahr", pay: "Monatliche Rate", burden: "Anteil am Einkommen" },
  },
  es: {
    homeLabel: "Inicio", faqHeading: "Preguntas frecuentes", relatedHeading: "Sigue explorando", sourceLine: "Fuentes",
    links: { calculator: "La calculadora de asequibilidad completa", methodology: "Cómo medimos la asequibilidad", data: "Datos y fuentes", sister: "howpoorami.org: ¿dónde queda tu ingreso?" },
    table: { country: "País", price: "Precio típico de una vivienda", income: "Ingreso mediano del hogar", years: "Años de ingreso", rate: "Tipo hipotecario", max: "Precio máximo con ingreso mediano", dep: "Entrada mínima", depAmt: "Entrada de la vivienda típica", save: "Años para ahorrar", from: "Primer año", now: "Último año", pay: "Cuota mensual", burden: "Parte del ingreso" },
  },
  fr: {
    homeLabel: "Accueil", faqHeading: "Questions fréquentes", relatedHeading: "Pour aller plus loin", sourceLine: "Sources",
    links: { calculator: "Le calculateur d'accessibilité complet", methodology: "Comment nous mesurons l'accessibilité", data: "Données et sources", sister: "howpoorami.org : où se situe votre revenu ?" },
    table: { country: "Pays", price: "Prix d'un logement type", income: "Revenu médian du ménage", years: "Années de revenu", rate: "Taux du prêt", max: "Prix max. au revenu médian", dep: "Apport minimum", depAmt: "Apport sur le logement type", save: "Années d'épargne", from: "Première année", now: "Dernière année", pay: "Mensualité", burden: "Part du revenu" },
  },
  it: {
    homeLabel: "Home", faqHeading: "Domande frequenti", relatedHeading: "Continua a esplorare", sourceLine: "Fonti",
    links: { calculator: "Il calcolatore di accessibilità completo", methodology: "Come misuriamo l'accessibilità", data: "Dati e fonti", sister: "howpoorami.org: dove si colloca il tuo reddito?" },
    table: { country: "Paese", price: "Prezzo di una casa tipo", income: "Reddito mediano familiare", years: "Anni di reddito", rate: "Tasso del mutuo", max: "Prezzo max. al reddito mediano", dep: "Anticipo minimo", depAmt: "Anticipo sulla casa tipo", save: "Anni per risparmiare", from: "Primo anno", now: "Ultimo anno", pay: "Rata mensile", burden: "Quota del reddito" },
  },
  pt: {
    homeLabel: "Início", faqHeading: "Perguntas frequentes", relatedHeading: "Continue a explorar", sourceLine: "Fontes",
    links: { calculator: "A calculadora de acessibilidade completa", methodology: "Como medimos a acessibilidade", data: "Dados e fontes", sister: "howpoorami.org: onde fica o seu rendimento?" },
    table: { country: "País", price: "Preço típico de uma casa", income: "Rendimento mediano do agregado", years: "Anos de rendimento", rate: "Taxa do crédito", max: "Preço máx. com rendimento mediano", dep: "Entrada mínima", depAmt: "Entrada na casa típica", save: "Anos para poupar", from: "Primeiro ano", now: "Último ano", pay: "Prestação mensal", burden: "Parte do rendimento" },
  },
  ja: {
    homeLabel: "ホーム", faqHeading: "よくある質問", relatedHeading: "さらに詳しく", sourceLine: "出典",
    links: { calculator: "住宅購入のしやすさ計算ツール", methodology: "購入しやすさの測り方", data: "データと出典", sister: "howpoorami.org：あなたの収入は何位？" },
    table: { country: "国", price: "標準的な住宅価格", income: "世帯所得の中央値", years: "年収の何年分か", rate: "住宅ローン金利", max: "中央値所得での上限価格", dep: "最低頭金", depAmt: "標準的な住宅の頭金", save: "貯蓄に必要な年数", from: "最初の年", now: "最新の年", pay: "月々の返済額", burden: "所得に占める割合" },
  },
  "zh-cn": {
    homeLabel: "首页", faqHeading: "常见问题", relatedHeading: "继续了解", sourceLine: "来源",
    links: { calculator: "完整的购房负担能力计算器", methodology: "我们如何衡量购房负担", data: "数据与来源", sister: "howpoorami.org：您的收入排在哪里？" },
    table: { country: "国家", price: "典型住房价格", income: "家庭收入中位数", years: "相当于几年收入", rate: "房贷利率", max: "中位收入可承受的最高价格", dep: "最低首付", depAmt: "典型住房的首付", save: "攒首付所需年数", from: "起始年份", now: "最新年份", pay: "每月还款", burden: "占收入比例" },
  },
};
