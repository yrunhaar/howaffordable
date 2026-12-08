/** Insights hub copy per locale (free of fs/component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";

export interface InsightsHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const INSIGHTS_HUB_COPY: Readonly<Record<LocaleCode, InsightsHubCopy>> = {
  en: {
    title: "Insights: housing prices, incomes and mortgage rates",
    description: "Data-driven reads on how affordable homes are, built on official statistics, with the source and year for every number.",
    intro: "Short, sourced reads on what homes cost relative to incomes and interest rates. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
  },
  es: {
    title: "Análisis: precios de la vivienda, ingresos y tipos hipotecarios",
    description: "Lecturas basadas en datos sobre lo asequibles que son las viviendas, a partir de estadísticas oficiales, con la fuente y el año de cada cifra.",
    intro: "Lecturas breves y con fuentes sobre lo que cuestan las viviendas en relación con los ingresos y los tipos de interés. Cada cifra procede de los datos de este sitio, indica su año y enlaza con su fuente.",
  },
  de: {
    title: "Analysen: Immobilienpreise, Einkommen und Hypothekenzinsen",
    description: "Datengestützte Analysen dazu, wie erschwinglich Wohneigentum ist, auf Basis amtlicher Statistiken, mit Quelle und Jahr zu jeder Zahl.",
    intro: "Kurze, belegte Analysen dazu, was Wohnraum im Verhältnis zu Einkommen und Zinsen kostet. Jede Zahl stammt aus den Daten dieser Website, nennt ihr Jahr und verweist auf ihre Quelle.",
  },
  fr: {
    title: "Analyses : prix immobiliers, revenus et taux hypothécaires",
    description: "Des analyses fondées sur les données pour savoir si le logement est abordable, à partir de statistiques officielles, avec la source et l'année de chaque chiffre.",
    intro: "De courtes analyses sourcées sur le coût du logement par rapport aux revenus et aux taux d'intérêt. Chaque chiffre provient des données de ce site, indique son année et renvoie à sa source.",
  },
  it: {
    title: "Approfondimenti: prezzi delle case, redditi e tassi sui mutui",
    description: "Letture basate sui dati su quanto siano accessibili le case, costruite su statistiche ufficiali, con fonte e anno per ogni numero.",
    intro: "Brevi letture con fonti su quanto costano le case rispetto ai redditi e ai tassi d'interesse. Ogni cifra deriva dai dati di questo sito, riporta il suo anno e rimanda alla sua fonte.",
  },
  pt: {
    title: "Análises: preços da habitação, rendimentos e taxas de crédito à habitação",
    description: "Leituras baseadas em dados sobre quão acessível é a habitação, a partir de estatísticas oficiais, com a fonte e o ano de cada número.",
    intro: "Leituras curtas e com fontes sobre quanto custa a habitação em relação aos rendimentos e às taxas de juro. Cada valor vem dos dados deste site, indica o seu ano e liga à sua fonte.",
  },
  ja: {
    title: "インサイト：住宅価格、所得、住宅ローン金利",
    description: "公的統計に基づき、住宅の買いやすさをデータで読み解きます。すべての数値に出典と年を示しています。",
    intro: "住宅の価格を所得や金利と比べてどう見るかを、出典付きで短く解説します。すべての数値は当サイトのデータに基づき、年を明記し、出典にリンクしています。",
  },
  "zh-cn": {
    title: "洞察：房价、收入与抵押贷款利率",
    description: "基于官方统计数据，解读住房有多可负担，每一个数字都标明来源和年份。",
    intro: "用简短且有来源的文章，说明住房价格相对于收入和利率意味着什么。每个数字都来自本站数据，标注年份并链接到来源。",
  },
};
