/**
 * Localized page-metadata strings for howaffordable. Titles of the section
 * pages come from the dictionary (nav / map / report); this file holds the
 * descriptions and the country templates. `{inCountry}` is the localized
 * "in Germany" phrase from the family country table; `{ratio}` is the
 * price-to-income multiple.
 */
import type { LocaleCode } from "@family/i18n/locales";

export type SectionKey = "compare" | "report" | "map" | "about" | "faq" | "methodology";

export interface PageStrings {
  readonly sections: Readonly<Record<SectionKey, string>>;
  readonly countryTitle: string;
  readonly countryDescription: string;
}

export const PAGE_STRINGS: Readonly<Record<LocaleCode, PageStrings>> = {
  en: {
    sections: {
      compare: "Side by side: median home price, household income, price-to-income ratio and mortgage rates, each with its source and year.",
      report: "A personal housing affordability report with your numbers, as a PDF you can keep. Generated in your browser.",
      map: "World map of housing affordability: price-to-income, mortgage rates and median home prices for every country with sourced data.",
      about: "Why howaffordable.org exists: open data, real numbers, no tracking.",
      faq: "Answers about how affordability is calculated, which data is used and how often it is updated.",
      methodology: "Every formula, data source and assumption behind the affordability numbers.",
    },
    countryTitle: "Can you afford a house {inCountry}? About {ratio}x income",
    countryDescription: "Median home price against median household income {inCountry}: about {ratio}x. Mortgage rate, down payment and years to save, with sources.",
  },
  es: {
    sections: {
      compare: "Comparación directa: precio mediano de la vivienda, ingreso del hogar, relación precio-ingreso y tipos hipotecarios, con fuente y año.",
      report: "Un informe personal de asequibilidad de la vivienda con tus cifras, en PDF. Se genera en tu navegador.",
      map: "Mapa mundial de la asequibilidad de la vivienda: precio-ingreso, tipos hipotecarios y precios medianos en cada país con datos verificables.",
      about: "Por qué existe howaffordable.org: datos abiertos, cifras reales, sin rastreo.",
      faq: "Respuestas sobre cómo se calcula la asequibilidad, qué datos se usan y cada cuánto se actualizan.",
      methodology: "Cada fórmula, fuente de datos y supuesto detrás de las cifras de asequibilidad.",
    },
    countryTitle: "¿Puedes comprar una casa {inCountry}? Unas {ratio} veces el ingreso",
    countryDescription: "Precio mediano de la vivienda frente al ingreso mediano del hogar {inCountry}: unas {ratio} veces. Tipo hipotecario, entrada y años de ahorro, con fuentes.",
  },
  de: {
    sections: {
      compare: "Direkter Vergleich: Medianpreis für Wohneigentum, Haushaltseinkommen, Preis-Einkommens-Verhältnis und Hypothekenzinsen, jeweils mit Quelle und Jahr.",
      report: "Ein persönlicher Bericht zur Erschwinglichkeit von Wohnraum mit Ihren Zahlen, als PDF. Wird in Ihrem Browser erstellt.",
      map: "Weltkarte der Erschwinglichkeit von Wohnraum: Preis-Einkommens-Verhältnis, Hypothekenzinsen und Medianpreise für jedes Land mit belegten Daten.",
      about: "Warum es howaffordable.org gibt: offene Daten, echte Zahlen, kein Tracking.",
      faq: "Antworten dazu, wie die Erschwinglichkeit berechnet wird, welche Daten genutzt werden und wie oft sie aktualisiert werden.",
      methodology: "Jede Formel, Datenquelle und Annahme hinter den Erschwinglichkeitszahlen.",
    },
    countryTitle: "Können Sie sich {inCountry} ein Haus leisten? Etwa {ratio}-faches Einkommen",
    countryDescription: "Medianpreis für Wohneigentum im Verhältnis zum mittleren Haushaltseinkommen {inCountry}: etwa {ratio}-fach. Hypothekenzins, Eigenkapital und Sparjahre, mit Quellen.",
  },
  fr: {
    sections: {
      compare: "Comparaison côte à côte : prix médian du logement, revenu des ménages, rapport prix-revenu et taux hypothécaires, avec source et année.",
      report: "Un rapport personnel sur l'accessibilité du logement avec vos chiffres, en PDF. Généré dans votre navigateur.",
      map: "Carte mondiale de l'accessibilité du logement : rapport prix-revenu, taux hypothécaires et prix médians pour chaque pays aux données sourcées.",
      about: "Pourquoi howaffordable.org existe : données ouvertes, chiffres réels, aucun suivi.",
      faq: "Réponses sur le calcul de l'accessibilité, les données utilisées et leur fréquence de mise à jour.",
      methodology: "Chaque formule, source de données et hypothèse derrière les chiffres d'accessibilité.",
    },
    countryTitle: "Pouvez-vous acheter un logement {inCountry} ? Environ {ratio} fois le revenu",
    countryDescription: "Prix médian du logement face au revenu médian des ménages {inCountry} : environ {ratio} fois. Taux hypothécaire, apport et années d'épargne, avec sources.",
  },
  "zh-cn": {
    sections: {
      compare: "并排比较：房价中位数、家庭收入、房价收入比和抵押贷款利率，均注明来源和年份。",
      report: "带有你的数据的个人住房负担能力报告，PDF 格式，在浏览器中生成。",
      map: "住房负担能力世界地图：每个有可靠数据来源的国家的房价收入比、抵押贷款利率和房价中位数。",
      about: "howaffordable.org 存在的原因：开放数据、真实数字、不追踪。",
      faq: "关于负担能力如何计算、使用哪些数据以及更新频率的解答。",
      methodology: "负担能力数字背后的每个公式、数据来源和假设。",
    },
    countryTitle: "{inCountry}你买得起房吗？约为收入的 {ratio} 倍",
    countryDescription: "{inCountry}房价中位数与家庭收入中位数之比约为 {ratio} 倍。附抵押贷款利率、首付和攒钱年数，并注明来源。",
  },
  ja: {
    sections: {
      compare: "住宅価格の中央値、世帯所得、価格所得倍率、住宅ローン金利を出典と年付きで並べて比較します。",
      report: "あなたの数値で作る住宅取得のしやすさレポート。PDF で、ブラウザ内で生成されます。",
      map: "住宅取得のしやすさの世界地図。出典のある各国の価格所得倍率、住宅ローン金利、住宅価格の中央値。",
      about: "howaffordable.org がある理由：オープンデータ、実際の数字、トラッキングなし。",
      faq: "取得のしやすさの計算方法、使用データ、更新頻度についての回答。",
      methodology: "取得のしやすさの数値の背後にある全ての計算式、データ出典、前提。",
    },
    countryTitle: "{inCountry}で家は買える？所得の約 {ratio} 倍",
    countryDescription: "{inCountry}の住宅価格の中央値は世帯所得の中央値の約 {ratio} 倍。住宅ローン金利、頭金、貯蓄年数を出典付きで。",
  },
  pt: {
    sections: {
      compare: "Comparação lado a lado: preço mediano da habitação, rendimento do agregado, rácio preço-rendimento e taxas de crédito à habitação, com fonte e ano.",
      report: "Um relatório pessoal de acessibilidade à habitação com os seus números, em PDF. Gerado no seu navegador.",
      map: "Mapa mundial da acessibilidade à habitação: preço-rendimento, taxas de crédito e preços medianos em cada país com dados comprovados.",
      about: "Porque existe o howaffordable.org: dados abertos, números reais, sem rastreamento.",
      faq: "Respostas sobre como a acessibilidade é calculada, que dados são usados e com que frequência são atualizados.",
      methodology: "Cada fórmula, fonte de dados e pressuposto por trás dos números de acessibilidade.",
    },
    countryTitle: "Consegue comprar casa {inCountry}? Cerca de {ratio} vezes o rendimento",
    countryDescription: "Preço mediano da habitação face ao rendimento mediano do agregado {inCountry}: cerca de {ratio} vezes. Taxa de crédito, entrada e anos a poupar, com fontes.",
  },
  it: {
    sections: {
      compare: "Confronto affiancato: prezzo mediano delle case, reddito familiare, rapporto prezzo-reddito e tassi sui mutui, con fonte e anno.",
      report: "Un rapporto personale sull'accessibilità abitativa con i tuoi numeri, in PDF. Generato nel tuo browser.",
      map: "Mappa mondiale dell'accessibilità abitativa: rapporto prezzo-reddito, tassi sui mutui e prezzi mediani per ogni paese con dati documentati.",
      about: "Perché esiste howaffordable.org: dati aperti, numeri reali, nessun tracciamento.",
      faq: "Risposte su come si calcola l'accessibilità, quali dati si usano e ogni quanto si aggiornano.",
      methodology: "Ogni formula, fonte di dati e ipotesi dietro i numeri sull'accessibilità.",
    },
    countryTitle: "Puoi comprare casa {inCountry}? Circa {ratio} volte il reddito",
    countryDescription: "Prezzo mediano delle case rispetto al reddito mediano delle famiglie {inCountry}: circa {ratio} volte. Tasso sul mutuo, anticipo e anni di risparmio, con fonti.",
  },
};

/** Localized title of the /map page (the dictionary's `map.title` is still English in 7 locales). */
export const MAP_TITLE: Readonly<Record<LocaleCode, string>> = {
  en: "World map of housing affordability",
  es: "Mapa mundial de la asequibilidad de la vivienda",
  de: "Weltkarte der Erschwinglichkeit von Wohnraum",
  fr: "Carte mondiale de l'accessibilité du logement",
  "zh-cn": "住房负担能力世界地图",
  ja: "住宅取得のしやすさ 世界地図",
  pt: "Mapa mundial da acessibilidade à habitação",
  it: "Mappa mondiale dell'accessibilità abitativa",
};
