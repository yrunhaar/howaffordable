/** Copy for the Broadsheet home (hero sentence calculator, result, charts, billionaire teaser). Placeholders: {n} {country} {x} {pct} {year} {then} {have} {need}. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeBroadsheetCopy {
  /** The lens word inside the localized H1, set in accent italic ("" = none, e.g. CJK). */
  readonly lens: string;
  readonly sub: string;
  /** Sentence calculator: "{pre} [income] {mid} [savings] {mid2} [country]{post}". */
  readonly pre: string;
  readonly mid: string;
  readonly mid2: string;
  readonly post: string;
  readonly incomeLabel: string;
  readonly savingsLabel: string;
  readonly countryLabel: string;
  readonly tag: string;
  readonly label: string;
  readonly barHome: string;
  readonly barYou: string;
  readonly within: string;
  readonly shortBy: string;
  readonly deposit: string;
  /** After the first edit, aimed at the market, never at the reader. */
  readonly quipOk: string;
  readonly quipShort: string;
  readonly chartH2: string;
  readonly chartDek: string;
  readonly tabTime: string;
  readonly tabCountries: string;
  readonly capTime: string;
  readonly capCountries: string;
  readonly you: string;
  readonly panel: string;
  readonly yearsUnit: string;
  readonly note: string;
  readonly more: string;
  readonly teaserHeading: string;
  readonly teaserBody: string;
  readonly teaserCta: string;
}

export const HOME_BROADSHEET: Readonly<Record<LocaleCode, HomeBroadsheetCopy>> = {
  en: {
    lens: "afford", sub: "Your pay and savings against today’s house prices.",
    pre: "We take home", mid: "a year, with", mid2: "saved, in", post: ".",
    incomeLabel: "Annual take-home household income", savingsLabel: "Savings", countryLabel: "Country",
    tag: "Where you stand", label: "years of your take-home pay buy a typical home in {country}",
    barHome: "Typical home · {x}", barYou: "What you can borrow · {x}", within: "within reach", shortBy: "{pct}% short", deposit: "Deposit saved: {have} of {need}",
    quipOk: "You could buy the typical home, with room to spare. The market would like you to know it was close.",
    quipShort: "The typical home is out of reach by {x}. In {year} the same home cost {then} years of pay: the goalposts moved, not you.",
    chartH2: "The goalposts moved", chartDek: "Home prices ran away from pay and have mostly not come back.",
    tabTime: "Over time", tabCountries: "By country", capTime: "Typical home price divided by household income, {country}", capCountries: "Years of household income for a typical home",
    you: "You", panel: "Panel average", yearsUnit: "×",
    note: "Price-to-income index scaled to today’s national anchor.", more: "How we measure this",
    teaserHeading: "Your street, next to a fortune", teaserBody: "A home is a lifetime of pay. How long would the same pay take to reach the wealth of the very richest?", teaserCta: "Compare with a billionaire",
  },
  de: {
    lens: "leisten", sub: "Ihr Einkommen und Erspartes gegen die Hauspreise von heute.",
    pre: "Wir haben netto", mid: "im Jahr, mit", mid2: "gespart, in", post: ".",
    incomeLabel: "Jährliches Haushalts-Nettoeinkommen", savingsLabel: "Erspartes", countryLabel: "Land",
    tag: "Wo Sie stehen", label: "Jahresnettoeinkommen kostet ein typisches Haus in {country}",
    barHome: "Typisches Haus · {x}", barYou: "Ihr Kreditrahmen · {x}", within: "in Reichweite", shortBy: "{pct}% zu wenig", deposit: "Eigenkapital gespart: {have} von {need}",
    quipOk: "Sie könnten das typische Haus kaufen, mit Luft nach oben. Der Markt möchte, dass Sie wissen, dass es knapp war.",
    quipShort: "Das typische Haus liegt um {x} außer Reichweite. {year} kostete dasselbe Haus {then} Jahreseinkommen: die Torpfosten wurden verschoben, nicht Sie.",
    chartH2: "Die Torpfosten wurden verschoben", chartDek: "Die Hauspreise sind dem Einkommen davongelaufen und kaum zurückgekommen.",
    tabTime: "Im Zeitverlauf", tabCountries: "Nach Land", capTime: "Preis eines typischen Hauses geteilt durch das Haushaltseinkommen, {country}", capCountries: "Haushaltsjahreseinkommen für ein typisches Haus",
    you: "Sie", panel: "Durchschnitt der Länder", yearsUnit: "×",
    note: "Preis-Einkommens-Index, skaliert auf den heutigen nationalen Ankerwert.", more: "So messen wir das",
    teaserHeading: "Ihre Straße neben einem Vermögen", teaserBody: "Ein Haus ist ein Arbeitsleben. Wie lange bräuchte dasselbe Einkommen, um das Vermögen der Allerreichsten zu erreichen?", teaserCta: "Mit einem Milliardär vergleichen",
  },
  es: {
    lens: "permitirte", sub: "Tu sueldo y tus ahorros frente a los precios de hoy.",
    pre: "Ingresamos netos", mid: "al año, con", mid2: "ahorrados, en", post: ".",
    incomeLabel: "Ingresos netos anuales del hogar", savingsLabel: "Ahorros", countryLabel: "País",
    tag: "Dónde estás", label: "años de ingresos netos cuesta una vivienda típica en {country}",
    barHome: "Vivienda típica · {x}", barYou: "Lo que puedes pedir · {x}", within: "al alcance", shortBy: "{pct}% por debajo", deposit: "Entrada ahorrada: {have} de {need}",
    quipOk: "Podrías comprar la vivienda típica, con margen. El mercado quiere que sepas que estuvo cerca.",
    quipShort: "La vivienda típica queda fuera de alcance por {x}. En {year} esa misma vivienda costaba {then} años de ingresos: movieron la portería, no tú.",
    chartH2: "Movieron la portería", chartDek: "Los precios se escaparon de los sueldos y en su mayoría no han vuelto.",
    tabTime: "Con el tiempo", tabCountries: "Por país", capTime: "Precio de una vivienda típica entre ingresos del hogar, {country}", capCountries: "Años de ingresos del hogar por una vivienda típica",
    you: "Tú", panel: "Media de los países", yearsUnit: "×",
    note: "Índice precio-ingresos escalado al ancla nacional de hoy.", more: "Cómo lo medimos",
    teaserHeading: "Tu calle, junto a una fortuna", teaserBody: "Una casa es toda una vida de sueldo. ¿Cuánto tardaría ese mismo sueldo en alcanzar la riqueza de los más ricos?", teaserCta: "Compárate con un multimillonario",
  },
  fr: {
    lens: "offrir", sub: "Votre salaire et votre épargne face aux prix d’aujourd’hui.",
    pre: "Nous gagnons net", mid: "par an, avec", mid2: "d’épargne, en", post: ".",
    incomeLabel: "Revenu net annuel du ménage", savingsLabel: "Épargne", countryLabel: "Pays",
    tag: "Où vous en êtes", label: "années de revenu net pour un logement typique en {country}",
    barHome: "Logement typique · {x}", barYou: "Votre capacité d’emprunt · {x}", within: "à portée", shortBy: "{pct}% en dessous", deposit: "Apport épargné : {have} sur {need}",
    quipOk: "Vous pourriez acheter le logement typique, avec de la marge. Le marché tient à ce que vous sachiez que c’était juste.",
    quipShort: "Le logement typique est hors de portée de {x}. En {year}, le même logement coûtait {then} années de revenu : on a déplacé les poteaux, pas vous.",
    chartH2: "On a déplacé les poteaux", chartDek: "Les prix se sont envolés par rapport aux revenus et sont rarement redescendus.",
    tabTime: "Dans le temps", tabCountries: "Par pays", capTime: "Prix d’un logement typique divisé par le revenu du ménage, {country}", capCountries: "Années de revenu du ménage pour un logement typique",
    you: "Vous", panel: "Moyenne des pays", yearsUnit: "×",
    note: "Indice prix-revenu ramené à l’ancrage national d’aujourd’hui.", more: "Comment nous mesurons",
    teaserHeading: "Votre rue, à côté d’une fortune", teaserBody: "Une maison, c’est une vie de salaire. Combien de temps faudrait-il au même salaire pour atteindre la fortune des plus riches ?", teaserCta: "Comparer avec un milliardaire",
  },
  it: {
    lens: "permetterti", sub: "Il tuo stipendio e i tuoi risparmi contro i prezzi di oggi.",
    pre: "Portiamo a casa", mid: "l’anno, con", mid2: "risparmiati, in", post: ".",
    incomeLabel: "Reddito netto annuo della famiglia", savingsLabel: "Risparmi", countryLabel: "Paese",
    tag: "Dove ti trovi", label: "anni di reddito netto per una casa tipica in {country}",
    barHome: "Casa tipica · {x}", barYou: "Quanto puoi chiedere · {x}", within: "alla portata", shortBy: "{pct}% in meno", deposit: "Anticipo risparmiato: {have} su {need}",
    quipOk: "Potresti comprare la casa tipica, con margine. Il mercato vuole che tu sappia che c’è mancato poco.",
    quipShort: "La casa tipica è fuori portata di {x}. Nel {year} la stessa casa costava {then} anni di reddito: hanno spostato le porte, non tu.",
    chartH2: "Hanno spostato le porte", chartDek: "I prezzi sono scappati dai redditi e per lo più non sono tornati.",
    tabTime: "Nel tempo", tabCountries: "Per paese", capTime: "Prezzo di una casa tipica diviso il reddito familiare, {country}", capCountries: "Anni di reddito familiare per una casa tipica",
    you: "Tu", panel: "Media dei paesi", yearsUnit: "×",
    note: "Indice prezzo-reddito riportato all’ancora nazionale di oggi.", more: "Come misuriamo",
    teaserHeading: "La tua strada, accanto a una fortuna", teaserBody: "Una casa è una vita di stipendio. Quanto ci metterebbe lo stesso stipendio a raggiungere la ricchezza dei più ricchi?", teaserCta: "Confrontati con un miliardario",
  },
  pt: {
    lens: "comprar", sub: "O seu salário e poupanças face aos preços de hoje.",
    pre: "Levamos para casa", mid: "por ano, com", mid2: "poupados, em", post: ".",
    incomeLabel: "Rendimento líquido anual do agregado", savingsLabel: "Poupanças", countryLabel: "País",
    tag: "Onde está", label: "anos de rendimento líquido para uma casa típica em {country}",
    barHome: "Casa típica · {x}", barYou: "O que pode pedir · {x}", within: "ao alcance", shortBy: "{pct}% abaixo", deposit: "Entrada poupada: {have} de {need}",
    quipOk: "Podia comprar a casa típica, com folga. O mercado quer que saiba que foi por pouco.",
    quipShort: "A casa típica fica fora do alcance por {x}. Em {year} a mesma casa custava {then} anos de rendimento: mudaram as balizas, não você.",
    chartH2: "Mudaram as balizas", chartDek: "Os preços fugiram aos salários e, na maioria, não voltaram.",
    tabTime: "Ao longo do tempo", tabCountries: "Por país", capTime: "Preço de uma casa típica a dividir pelo rendimento do agregado, {country}", capCountries: "Anos de rendimento do agregado para uma casa típica",
    you: "Você", panel: "Média dos países", yearsUnit: "×",
    note: "Índice preço-rendimento ajustado à âncora nacional de hoje.", more: "Como medimos",
    teaserHeading: "A sua rua, ao lado de uma fortuna", teaserBody: "Uma casa é uma vida de salário. Quanto tempo levaria o mesmo salário a chegar à riqueza dos mais ricos?", teaserCta: "Comparar com um bilionário",
  },
  ja: {
    lens: "", sub: "あなたの収入と貯蓄を、今の住宅価格と比べます。",
    pre: "手取りは年", mid: "、貯蓄は", mid2: "、住んでいる国は", post: "。",
    incomeLabel: "世帯の年間手取り収入", savingsLabel: "貯蓄", countryLabel: "国",
    tag: "あなたの位置", label: "年分の手取りで、{country}の標準的な住宅が買えます",
    barHome: "標準的な住宅 · {x}", barYou: "借りられる額 · {x}", within: "手が届く", shortBy: "{pct}%不足", deposit: "頭金の貯蓄：{need}のうち{have}",
    quipOk: "標準的な住宅に手が届きます。余裕もあります。市場は「惜しかった」と言いたいようです。",
    quipShort: "標準的な住宅には{x}届きません。{year}年には同じ住宅が収入{then}年分でした。ゴールが動いたのであって、あなたのせいではありません。",
    chartH2: "ゴールが動いた", chartDek: "住宅価格は収入を引き離し、ほとんど戻っていません。",
    tabTime: "時系列", tabCountries: "国別", capTime: "標準的な住宅価格÷世帯収入、{country}", capCountries: "標準的な住宅に必要な世帯収入の年数",
    you: "あなた", panel: "各国平均", yearsUnit: "倍",
    note: "価格収入比の指数を、現在の国別基準値に合わせています。", more: "測り方",
    teaserHeading: "あなたの街と、ある大富豪", teaserBody: "家は一生分の稼ぎです。同じ稼ぎで、最も豊かな人々の資産に届くまでどれくらいかかるでしょう。", teaserCta: "億万長者と比べる",
  },
  "zh-cn": {
    lens: "", sub: "用你的收入和储蓄，对照今天的房价。",
    pre: "我们每年到手", mid: "，存款", mid2: "，所在国家：", post: "。",
    incomeLabel: "家庭年度税后收入", savingsLabel: "存款", countryLabel: "国家",
    tag: "你的位置", label: "年的税后收入，可买下{country}的典型住房",
    barHome: "典型住房 · {x}", barYou: "可贷款额度 · {x}", within: "买得起", shortBy: "差{pct}%", deposit: "首付已存：{need}中的{have}",
    quipOk: "你买得起典型住房，还有余地。市场想让你知道，这差一点就不行了。",
    quipShort: "典型住房还差{x}。{year}年同样的房子只需{then}年收入：球门被挪动了，不是你的问题。",
    chartH2: "球门被挪动了", chartDek: "房价跑赢了收入，大多没有再回来。",
    tabTime: "随时间变化", tabCountries: "按国家", capTime: "典型住房价格除以家庭收入，{country}", capCountries: "买一套典型住房所需的家庭收入年数",
    you: "你", panel: "各国平均", yearsUnit: "倍",
    note: "房价收入比指数，已按今天的全国基准值缩放。", more: "我们如何衡量",
    teaserHeading: "你的街区，与一笔巨额财富", teaserBody: "一套房是一生的薪水。同样的薪水，要多久才能追上最富有者的财富？", teaserCta: "与亿万富翁比较",
  },
};
