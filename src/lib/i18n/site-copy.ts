/** Short site-specific UI strings the shared UI_COPY does not cover, per locale. Page copy stays in the dictionaries. */
import { tokenizeLocaleTable } from "@family/i18n/country-phrases";
import type { LocaleCode } from "@family/i18n/locales";

export interface SiteCopy {
  readonly eyebrow: string;
  readonly teaserEyebrow: string;
  readonly teaserSentence: string;
  readonly teaserHistory: string;
  readonly priceToIncomeUnit: string;
  readonly mostUnaffordable: string;
  readonly mostAffordable: string;
  readonly shownAverage: string;
  readonly shownHistorical: string;
  readonly ratioNote: string;
  readonly ofMedian: string;
  readonly anchorLine: string;
  readonly historyAria: string;
  readonly rankEyebrow: string;
  readonly rankSentence: string;
  readonly rankLow: string;
  readonly rankHigh: string;
  readonly dataLine: string;
  readonly seeMethodology: string;
  readonly shareHero: string;
  readonly countryEyebrow: string;
  readonly yourResult: string;
  readonly years: string;
}

const en: SiteCopy = {
  eyebrow: "OECD · BIS · national statistics",
  teaserEyebrow: "Typical home price ÷ household income",
  teaserSentence: "Across the countries shown, a typical home costs about {ratio} years of household income.",
  teaserHistory: "In the same countries, 1990–2010 averaged {ratio}×.",
  priceToIncomeUnit: "× income",
  mostUnaffordable: "Least affordable",
  mostAffordable: "Most affordable",
  shownAverage: "Average of countries shown",
  shownHistorical: "Same countries, 1990–2010 average",
  ratioNote: "Home price ÷ household income; bases differ by country.",
  ofMedian: "of the home price",
  anchorLine: "Home price {price} · mortgage rate {rate} · minimum down payment {down}",
  historyAria: "{country}: price-to-income over time",
  rankEyebrow: "Price-to-income rank",
  rankSentence: "{country} ranks {rank} of {total} countries, from most to least affordable.",
  rankLow: "Most affordable",
  rankHigh: "Least affordable",
  dataLine: "Data: OECD Affordable Housing, BIS property prices, ECB, Federal Reserve.",
  seeMethodology: "See methodology",
  shareHero: "Maximum home price I can afford in {country}: {value}",
  countryEyebrow: "Home price ÷ household income",
  yourResult: "Your result",
  years: "years",
};

const es: SiteCopy = {
  eyebrow: "OCDE · BPI · estadísticas nacionales",
  teaserEyebrow: "Precio típico de la vivienda ÷ ingresos del hogar",
  teaserSentence: "En los países mostrados, una vivienda típica cuesta unos {ratio} años de ingresos del hogar.",
  teaserHistory: "En los mismos países, 1990–2010 promedió {ratio}×.",
  priceToIncomeUnit: "× ingresos",
  mostUnaffordable: "Menos asequible",
  mostAffordable: "Más asequible",
  shownAverage: "Promedio de los países mostrados",
  shownHistorical: "Mismos países, promedio 1990–2010",
  ratioNote: "Precio de la vivienda ÷ ingresos del hogar; las bases difieren por país.",
  ofMedian: "del precio de la vivienda",
  anchorLine: "Precio de la vivienda {price} · tipo hipotecario {rate} · entrada mínima {down}",
  historyAria: "{country}: relación precio-ingresos a lo largo del tiempo",
  rankEyebrow: "Puesto precio-ingresos",
  rankSentence: "{country} ocupa el puesto {rank} de {total} países, del más al menos asequible.",
  rankLow: "Más asequible",
  rankHigh: "Menos asequible",
  dataLine: "Datos: OCDE Affordable Housing, precios inmobiliarios BPI, BCE, Reserva Federal.",
  seeMethodology: "Ver metodología",
  shareHero: "Precio máximo de vivienda que puedo permitirme en {country}: {value}",
  countryEyebrow: "Precio de la vivienda ÷ ingresos del hogar",
  yourResult: "Tu resultado",
  years: "años",
};

const de: SiteCopy = {
  eyebrow: "OECD · BIZ · nationale Statistiken",
  teaserEyebrow: "Typischer Immobilienpreis ÷ Haushaltseinkommen",
  teaserSentence: "In den gezeigten Ländern kostet ein typisches Haus etwa {ratio} Jahre Haushaltseinkommen.",
  teaserHistory: "In denselben Ländern lag der Schnitt 1990–2010 bei {ratio}×.",
  priceToIncomeUnit: "× Einkommen",
  mostUnaffordable: "Am wenigsten erschwinglich",
  mostAffordable: "Am erschwinglichsten",
  shownAverage: "Durchschnitt der gezeigten Länder",
  shownHistorical: "Dieselben Länder, Schnitt 1990–2010",
  ratioNote: "Hauspreis ÷ Haushaltseinkommen; die Basis unterscheidet sich je Land.",
  ofMedian: "des Wohnungspreises",
  anchorLine: "Hauspreis {price} · Hypothekenzins {rate} · Mindestanzahlung {down}",
  historyAria: "{country}: Preis-Einkommens-Verhältnis im Zeitverlauf",
  rankEyebrow: "Rang beim Preis-Einkommens-Verhältnis",
  rankSentence: "{country} liegt auf Rang {rank} von {total} Ländern, vom am meisten bis zum am wenigsten erschwinglichen.",
  rankLow: "Am erschwinglichsten",
  rankHigh: "Am wenigsten erschwinglich",
  dataLine: "Daten: OECD Affordable Housing, BIZ-Immobilienpreise, EZB, Federal Reserve.",
  seeMethodology: "Methodik ansehen",
  shareHero: "Maximaler Hauspreis, den ich mir in {country} leisten kann: {value}",
  countryEyebrow: "Hauspreis ÷ Haushaltseinkommen",
  yourResult: "Dein Ergebnis",
  years: "Jahre",
};

const fr: SiteCopy = {
  eyebrow: "OCDE · BRI · statistiques nationales",
  teaserEyebrow: "Prix typique d’un logement ÷ revenu du ménage",
  teaserSentence: "Dans les pays présentés, un logement typique coûte environ {ratio} années de revenu du ménage.",
  teaserHistory: "Dans les mêmes pays, la moyenne 1990–2010 était de {ratio}×.",
  priceToIncomeUnit: "× revenu",
  mostUnaffordable: "Le moins abordable",
  mostAffordable: "Le plus abordable",
  shownAverage: "Moyenne des pays présentés",
  shownHistorical: "Mêmes pays, moyenne 1990–2010",
  ratioNote: "Prix du logement ÷ revenu du ménage ; les bases diffèrent selon le pays.",
  ofMedian: "du prix du logement",
  anchorLine: "Prix du logement {price} · taux hypothécaire {rate} · apport minimal {down}",
  historyAria: "{country} : rapport prix/revenu au fil du temps",
  rankEyebrow: "Rang prix/revenu",
  rankSentence: "{country} est classé {rank}e sur {total} pays, du plus au moins abordable.",
  rankLow: "Le plus abordable",
  rankHigh: "Le moins abordable",
  dataLine: "Données : OCDE Affordable Housing, prix immobiliers BRI, BCE, Réserve fédérale.",
  seeMethodology: "Voir la méthodologie",
  shareHero: "Prix maximal d’un logement que je peux me permettre en {country} : {value}",
  countryEyebrow: "Prix du logement ÷ revenu du ménage",
  yourResult: "Votre résultat",
  years: "ans",
};

const pt: SiteCopy = {
  eyebrow: "OCDE · BIS · estatísticas nacionais",
  teaserEyebrow: "Preço típico da habitação ÷ rendimento do agregado",
  teaserSentence: "Nos países mostrados, uma casa típica custa cerca de {ratio} anos de rendimento do agregado.",
  teaserHistory: "Nos mesmos países, 1990–2010 teve média de {ratio}×.",
  priceToIncomeUnit: "× rendimento",
  mostUnaffordable: "Menos acessível",
  mostAffordable: "Mais acessível",
  shownAverage: "Média dos países mostrados",
  shownHistorical: "Mesmos países, média 1990–2010",
  ratioNote: "Preço da habitação ÷ rendimento do agregado; as bases diferem por país.",
  ofMedian: "do preço da habitação",
  anchorLine: "Preço da habitação {price} · taxa hipotecária {rate} · entrada mínima {down}",
  historyAria: "{country}: relação preço-rendimento ao longo do tempo",
  rankEyebrow: "Posição preço-rendimento",
  rankSentence: "{country} ocupa a posição {rank} de {total} países, do mais ao menos acessível.",
  rankLow: "Mais acessível",
  rankHigh: "Menos acessível",
  dataLine: "Dados: OCDE Affordable Housing, preços imobiliários BIS, BCE, Reserva Federal.",
  seeMethodology: "Ver metodologia",
  shareHero: "Preço máximo de casa que posso pagar em {country}: {value}",
  countryEyebrow: "Preço da habitação ÷ rendimento do agregado",
  yourResult: "O seu resultado",
  years: "anos",
};

const it: SiteCopy = {
  eyebrow: "OCSE · BRI · statistiche nazionali",
  teaserEyebrow: "Prezzo tipico della casa ÷ reddito familiare",
  teaserSentence: "Nei paesi mostrati, una casa tipica costa circa {ratio} anni di reddito familiare.",
  teaserHistory: "Negli stessi paesi, la media 1990–2010 era {ratio}×.",
  priceToIncomeUnit: "× reddito",
  mostUnaffordable: "Meno accessibile",
  mostAffordable: "Più accessibile",
  shownAverage: "Media dei paesi mostrati",
  shownHistorical: "Stessi paesi, media 1990–2010",
  ratioNote: "Prezzo della casa ÷ reddito familiare; le basi differiscono per paese.",
  ofMedian: "del prezzo della casa",
  anchorLine: "Prezzo della casa {price} · tasso del mutuo {rate} · anticipo minimo {down}",
  historyAria: "{country}: rapporto prezzo-reddito nel tempo",
  rankEyebrow: "Posizione prezzo-reddito",
  rankSentence: "{country} è al posto {rank} su {total} paesi, dal più al meno accessibile.",
  rankLow: "Più accessibile",
  rankHigh: "Meno accessibile",
  dataLine: "Dati: OCSE Affordable Housing, prezzi immobiliari BRI, BCE, Federal Reserve.",
  seeMethodology: "Vedi la metodologia",
  shareHero: "Prezzo massimo della casa che posso permettermi in {country}: {value}",
  countryEyebrow: "Prezzo della casa ÷ reddito familiare",
  yourResult: "Il tuo risultato",
  years: "anni",
};

const ja: SiteCopy = {
  eyebrow: "OECD · BIS · 各国統計",
  teaserEyebrow: "住宅価格の目安 ÷ 世帯所得",
  teaserSentence: "表示している国では、典型的な住宅は世帯所得の約{ratio}年分です。",
  teaserHistory: "同じ国の1990〜2010年の平均は{ratio}倍でした。",
  priceToIncomeUnit: "倍 所得",
  mostUnaffordable: "最も手が届きにくい",
  mostAffordable: "最も手が届きやすい",
  shownAverage: "表示国の平均",
  shownHistorical: "同じ国の1990〜2010年平均",
  ratioNote: "住宅価格 ÷ 世帯所得（基準は国ごとに異なります）。",
  ofMedian: "（住宅価格に対して）",
  anchorLine: "住宅価格 {price} · 住宅ローン金利 {rate} · 最低頭金 {down}",
  historyAria: "{country}：価格所得比の推移",
  rankEyebrow: "価格所得比の順位",
  rankSentence: "{country}は{total}か国中{rank}位です（手が届きやすい順）。",
  rankLow: "手が届きやすい",
  rankHigh: "手が届きにくい",
  dataLine: "データ：OECD Affordable Housing、BIS不動産価格、ECB、米連邦準備制度。",
  seeMethodology: "方法論を見る",
  shareHero: "{country}で購入できる住宅の上限価格：{value}",
  countryEyebrow: "住宅価格 ÷ 世帯所得",
  yourResult: "あなたの結果",
  years: "年",
};

const zhCn: SiteCopy = {
  eyebrow: "OECD · BIS · 各国统计",
  teaserEyebrow: "典型房价 ÷ 家庭收入",
  teaserSentence: "在所示国家中，一套典型住房约合家庭收入的{ratio}年。",
  teaserHistory: "同样这些国家在1990–2010年的平均值为{ratio}倍。",
  priceToIncomeUnit: "倍 收入",
  mostUnaffordable: "最难负担",
  mostAffordable: "最易负担",
  shownAverage: "所示国家平均",
  shownHistorical: "同一批国家 1990–2010 年平均",
  ratioNote: "房价 ÷ 家庭收入；各国口径不同。",
  ofMedian: "（占房价）",
  anchorLine: "房价 {price} · 房贷利率 {rate} · 最低首付 {down}",
  historyAria: "{country}：房价收入比走势",
  rankEyebrow: "房价收入比排名",
  rankSentence: "{country}在{total}个国家中排第{rank}位（从最易到最难负担）。",
  rankLow: "最易负担",
  rankHigh: "最难负担",
  dataLine: "数据：OECD Affordable Housing、BIS 房地产价格、欧洲央行、美联储。",
  seeMethodology: "查看方法说明",
  shareHero: "我在{country}能负担的最高房价：{value}",
  countryEyebrow: "房价 ÷ 家庭收入",
  yourResult: "你的结果",
  years: "年",
};

export const SITE_COPY: Readonly<Record<LocaleCode, SiteCopy>> = tokenizeLocaleTable({ en, es, de, fr, pt, it, ja, "zh-cn": zhCn } satisfies Record<LocaleCode, SiteCopy>);
