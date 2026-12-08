import type { LocaleCode } from "@family/i18n/locales";
import type { TableLabels } from "@/lib/landing-figures";
import type { CopyFaq } from "./types";

export interface LandingUi {
  readonly homeLabel: string;
  readonly faqHeading: string;
  readonly relatedHeading: string;
  readonly sourceLine: string;
  readonly links: { readonly calculator: string; readonly methodology: string; readonly data: string; readonly sister: string };
  readonly table: TableLabels;
  /** Shared FAQ for locales without page-specific questions. */
  readonly faq: readonly CopyFaq[];
}

export const LANDING_UI: Readonly<Record<LocaleCode, LandingUi>> = {
  en: {
    homeLabel: "Home", faqHeading: "Frequently asked questions", relatedHeading: "Keep exploring", sourceLine: "Sources",
    links: { calculator: "The full affordability calculator", methodology: "How we measure affordability", data: "Data and sources", sister: "howpoorami.org: where does your income rank?" },
    table: { country: "Country", price: "Typical home price", income: "Median household income", years: "Years of income", rate: "Mortgage rate", max: "Max price at median income", dep: "Minimum deposit", depAmt: "Deposit on typical home", save: "Years to save", from: "First year", now: "Latest year", pay: "Monthly payment", burden: "Share of income" },
    faq: [],
  },
  de: {
    homeLabel: "Startseite", faqHeading: "Häufige Fragen", relatedHeading: "Weiterlesen", sourceLine: "Quellen",
    links: { calculator: "Der vollständige Erschwinglichkeitsrechner", methodology: "So messen wir Erschwinglichkeit", data: "Daten und Quellen", sister: "howpoorami.org: Wo liegt Ihr Einkommen?" },
    table: { country: "Land", price: "Typischer Hauspreis", income: "Mittleres Haushaltseinkommen", years: "Jahreseinkommen", rate: "Hypothekenzins", max: "Höchstpreis bei mittlerem Einkommen", dep: "Mindestanzahlung", depAmt: "Anzahlung für typisches Haus", save: "Jahre zum Sparen", from: "Erstes Jahr", now: "Letztes Jahr", pay: "Monatliche Rate", burden: "Anteil am Einkommen" },
    faq: [
      { question: "Ist das eine Finanzberatung?", answer: "Nein. Es ist eine Bildungsschätzung auf Grundlage öffentlicher Statistiken. Echte Kreditgrenzen hängen von Bank, Kreditart und Bonität ab. Sprechen Sie vor einer Entscheidung mit einer Bank oder einer unabhängigen Beratung." },
      { question: "Welches Einkommen soll ich eingeben?", answer: "Das jährliche Haushaltseinkommen nach Steuern, also das gemeinsame Nettoeinkommen aller Kreditnehmer. Banken prüfen meist das Bruttoeinkommen. Unser Rechner wendet die 36 %-Grenze auf das Nettoeinkommen an und ist damit vorsichtiger." },
      { question: "Woher stammen die Zahlen?", answer: "Von nationalen Statistikämtern, der OECD, Eurostat und Zentralbanken. Jede Zahl nennt Quelle und Stand; der Zinssatz für {c} ist {rate} (Stand {period}). Alle Quellen stehen auf der Seite Daten und Quellen." },
      { question: "Werden meine Angaben gespeichert?", answer: "Nein. Einkommen, Ersparnisse und Schulden werden im Browser berechnet und nie an einen Server gesendet." },
      { question: "Welche Annahmen gelten für {c}?", answer: "Ein durchschnittlicher Hypothekenzins von {rate}, eine Mindestanzahlung von {dep} und eine Laufzeit von 30 Jahren. Alle Werte lassen sich im Rechner ändern, wo das möglich ist." },
      { question: "Wie stark wirkt eine Zinsänderung?", answer: "Ein Prozentpunkt mehr Zinsen senkt den Höchstpreis bei mittlerem Einkommen in {c} um etwa {delta}." },
    ],
  },
  es: {
    homeLabel: "Inicio", faqHeading: "Preguntas frecuentes", relatedHeading: "Sigue explorando", sourceLine: "Fuentes",
    links: { calculator: "La calculadora de asequibilidad completa", methodology: "Cómo medimos la asequibilidad", data: "Datos y fuentes", sister: "howpoorami.org: ¿dónde queda tu ingreso?" },
    table: { country: "País", price: "Precio típico de una vivienda", income: "Ingreso mediano del hogar", years: "Años de ingreso", rate: "Tipo hipotecario", max: "Precio máximo con ingreso mediano", dep: "Entrada mínima", depAmt: "Entrada de la vivienda típica", save: "Años para ahorrar", from: "Primer año", now: "Último año", pay: "Cuota mensual", burden: "Parte del ingreso" },
    faq: [
      { question: "¿Es esto asesoramiento financiero?", answer: "No. Es una estimación educativa basada en estadísticas públicas. Los límites reales de crédito dependen del banco, el tipo de préstamo y tu historial. Consulta con un banco o un asesor independiente antes de decidir." },
      { question: "¿Qué ingreso debo introducir?", answer: "El ingreso anual del hogar después de impuestos: el sueldo neto conjunto de todos los titulares. Los bancos suelen evaluar el ingreso bruto. Nuestra calculadora aplica el límite del 36 % al ingreso neto, así que es más prudente." },
      { question: "¿De dónde salen las cifras?", answer: "De oficinas nacionales de estadística, la OCDE, Eurostat y bancos centrales. Cada dato indica fuente y fecha; el tipo para {c} es {rate} ({period}). Todas las fuentes están en Datos y fuentes." },
      { question: "¿Se guardan mis datos?", answer: "No. Tus ingresos, ahorros y deudas se calculan en tu navegador y nunca se envían a un servidor." },
      { question: "¿Qué supuestos se usan para {c}?", answer: "Un tipo hipotecario medio de {rate}, una entrada mínima del {dep} y un plazo de 30 años. Puedes cambiar los valores en la calculadora cuando sea posible." },
      { question: "¿Cuánto influye un cambio de tipos?", answer: "Un punto porcentual más de tipo reduce el precio máximo con ingreso mediano en {c} en unos {delta}." },
    ],
  },
  fr: {
    homeLabel: "Accueil", faqHeading: "Questions fréquentes", relatedHeading: "Pour aller plus loin", sourceLine: "Sources",
    links: { calculator: "Le calculateur d'accessibilité complet", methodology: "Comment nous mesurons l'accessibilité", data: "Données et sources", sister: "howpoorami.org : où se situe votre revenu ?" },
    table: { country: "Pays", price: "Prix d'un logement type", income: "Revenu médian du ménage", years: "Années de revenu", rate: "Taux du prêt", max: "Prix max. au revenu médian", dep: "Apport minimum", depAmt: "Apport sur le logement type", save: "Années d'épargne", from: "Première année", now: "Dernière année", pay: "Mensualité", burden: "Part du revenu" },
    faq: [
      { question: "Est-ce un conseil financier ?", answer: "Non. C'est une estimation pédagogique fondée sur des statistiques publiques. Les limites réelles dépendent de la banque, du type de prêt et de votre dossier. Consultez une banque ou un conseiller indépendant avant de décider." },
      { question: "Quel revenu dois-je saisir ?", answer: "Le revenu annuel net du foyer, après impôts : la somme des revenus nets de tous les emprunteurs. Les banques testent plutôt le revenu brut. Notre calculateur applique la limite de 36 % au revenu net, il est donc plus prudent." },
      { question: "D'où viennent les chiffres ?", answer: "Des instituts nationaux de statistique, de l'OCDE, d'Eurostat et des banques centrales. Chaque chiffre indique sa source et sa date ; le taux pour {c} est {rate} ({period}). Toutes les sources figurent sur la page Données et sources." },
      { question: "Mes données sont-elles enregistrées ?", answer: "Non. Vos revenus, votre épargne et vos dettes sont traités dans votre navigateur et jamais envoyés à un serveur." },
      { question: "Quelles hypothèses pour {c} ?", answer: "Un taux moyen de {rate}, un apport minimum de {dep} et une durée de 30 ans. Vous pouvez modifier les valeurs dans le calculateur lorsque c'est possible." },
      { question: "Quel effet d'une variation de taux ?", answer: "Un point de pourcentage de plus sur le taux réduit d'environ {delta} le prix maximum au revenu médian en {c}." },
    ],
  },
  it: {
    homeLabel: "Home", faqHeading: "Domande frequenti", relatedHeading: "Continua a esplorare", sourceLine: "Fonti",
    links: { calculator: "Il calcolatore di accessibilità completo", methodology: "Come misuriamo l'accessibilità", data: "Dati e fonti", sister: "howpoorami.org: dove si colloca il tuo reddito?" },
    table: { country: "Paese", price: "Prezzo di una casa tipo", income: "Reddito mediano familiare", years: "Anni di reddito", rate: "Tasso del mutuo", max: "Prezzo max. al reddito mediano", dep: "Anticipo minimo", depAmt: "Anticipo sulla casa tipo", save: "Anni per risparmiare", from: "Primo anno", now: "Ultimo anno", pay: "Rata mensile", burden: "Quota del reddito" },
    faq: [
      { question: "È una consulenza finanziaria?", answer: "No. È una stima a scopo educativo basata su statistiche pubbliche. I limiti reali dipendono da banca, tipo di mutuo e profilo creditizio. Prima di decidere rivolgiti a una banca o a un consulente indipendente." },
      { question: "Quale reddito devo inserire?", answer: "Il reddito annuo familiare netto, dopo le imposte: la somma dei redditi netti di tutti gli intestatari. Le banche in genere valutano il reddito lordo. Il nostro calcolatore applica il limite del 36 % al netto, quindi è più prudente." },
      { question: "Da dove arrivano i dati?", answer: "Da istituti nazionali di statistica, OCSE, Eurostat e banche centrali. Ogni dato indica fonte e data; il tasso per {c} è {rate} ({period}). Tutte le fonti sono nella pagina Dati e fonti." },
      { question: "I miei dati vengono salvati?", answer: "No. Reddito, risparmi e debiti vengono elaborati nel tuo browser e non sono mai inviati a un server." },
      { question: "Quali ipotesi valgono per {c}?", answer: "Un tasso medio del {rate}, un anticipo minimo del {dep} e una durata di 30 anni. Puoi modificare i valori nel calcolatore dove possibile." },
      { question: "Quanto pesa una variazione dei tassi?", answer: "Un punto percentuale in più sul tasso riduce di circa {delta} il prezzo massimo al reddito mediano in {c}." },
    ],
  },
  pt: {
    homeLabel: "Início", faqHeading: "Perguntas frequentes", relatedHeading: "Continue a explorar", sourceLine: "Fontes",
    links: { calculator: "A calculadora de acessibilidade completa", methodology: "Como medimos a acessibilidade", data: "Dados e fontes", sister: "howpoorami.org: onde fica o seu rendimento?" },
    table: { country: "País", price: "Preço típico de uma casa", income: "Rendimento mediano do agregado", years: "Anos de rendimento", rate: "Taxa do crédito", max: "Preço máx. com rendimento mediano", dep: "Entrada mínima", depAmt: "Entrada na casa típica", save: "Anos para poupar", from: "Primeiro ano", now: "Último ano", pay: "Prestação mensal", burden: "Parte do rendimento" },
    faq: [
      { question: "Isto é aconselhamento financeiro?", answer: "Não. É uma estimativa educativa baseada em estatísticas públicas. Os limites reais dependem do banco, do tipo de crédito e do seu perfil. Fale com um banco ou com um consultor independente antes de decidir." },
      { question: "Que rendimento devo introduzir?", answer: "O rendimento anual líquido do agregado, depois de impostos: a soma dos rendimentos líquidos de todos os titulares. Os bancos costumam avaliar o rendimento bruto. A nossa calculadora aplica o limite de 36 % ao líquido, por isso é mais prudente." },
      { question: "De onde vêm os números?", answer: "De institutos nacionais de estatística, da OCDE, do Eurostat e de bancos centrais. Cada número indica fonte e data; a taxa para {c} é {rate} ({period}). Todas as fontes estão na página Dados e fontes." },
      { question: "Os meus dados ficam guardados?", answer: "Não. Rendimentos, poupanças e dívidas são calculados no seu navegador e nunca são enviados para um servidor." },
      { question: "Que pressupostos se usam para {c}?", answer: "Uma taxa média de {rate}, uma entrada mínima de {dep} e um prazo de 30 anos. Pode alterar os valores na calculadora sempre que possível." },
      { question: "Quanto pesa uma mudança nas taxas?", answer: "Mais um ponto percentual na taxa reduz em cerca de {delta} o preço máximo com rendimento mediano em {c}." },
    ],
  },
  ja: {
    homeLabel: "ホーム", faqHeading: "よくある質問", relatedHeading: "さらに詳しく", sourceLine: "出典",
    links: { calculator: "住宅購入のしやすさ計算ツール", methodology: "購入しやすさの測り方", data: "データと出典", sister: "howpoorami.org：あなたの収入は何位？" },
    table: { country: "国", price: "標準的な住宅価格", income: "世帯所得の中央値", years: "年収の何年分か", rate: "住宅ローン金利", max: "中央値所得での上限価格", dep: "最低頭金", depAmt: "標準的な住宅の頭金", save: "貯蓄に必要な年数", from: "最初の年", now: "最新の年", pay: "月々の返済額", burden: "所得に占める割合" },
    faq: [
      { question: "これは金融アドバイスですか。", answer: "いいえ。公的統計に基づく教育目的の試算です。実際の融資条件は金融機関、ローンの種類、信用状況によって異なります。判断の前に金融機関や独立した専門家にご相談ください。" },
      { question: "どの所得を入力すればよいですか。", answer: "世帯の年間手取り（税引後）所得、つまり借り手全員の手取りの合計です。金融機関は通常、税引前の所得で審査します。当サイトは手取りに36%の上限を適用するため、より慎重な結果になります。" },
      { question: "数値の出典は何ですか。", answer: "各国の統計機関、OECD、Eurostat、中央銀行です。各数値に出典と時点を表示しており、{c}の金利は{rate}（{period}時点）です。すべての出典は「データと出典」ページにあります。" },
      { question: "入力した内容は保存されますか。", answer: "いいえ。所得、貯蓄、債務はブラウザ内で計算され、サーバーには送信されません。" },
      { question: "{c}ではどんな前提ですか。", answer: "平均金利{rate}、最低頭金{dep}、返済期間30年です。可能な項目は計算ツールで変更できます。" },
      { question: "金利が変わると結果はどれくらい動きますか。", answer: "金利が1ポイント上がると、{c}の中央値所得での上限価格は約{delta}下がります。" },
    ],
  },
  "zh-cn": {
    homeLabel: "首页", faqHeading: "常见问题", relatedHeading: "继续了解", sourceLine: "来源",
    links: { calculator: "完整的购房负担能力计算器", methodology: "我们如何衡量购房负担", data: "数据与来源", sister: "howpoorami.org：您的收入排在哪里？" },
    table: { country: "国家", price: "典型住房价格", income: "家庭收入中位数", years: "相当于几年收入", rate: "房贷利率", max: "中位收入可承受的最高价格", dep: "最低首付", depAmt: "典型住房的首付", save: "攒首付所需年数", from: "起始年份", now: "最新年份", pay: "每月还款", burden: "占收入比例" },
    faq: [
      { question: "这是理财建议吗？", answer: "不是。这是基于公开统计数据的教育性估算。实际贷款额度取决于银行、贷款类型和个人信用。做决定前请咨询银行或独立顾问。" },
      { question: "应该输入哪种收入？", answer: "请输入家庭年度税后收入，即所有借款人的到手收入之和。银行通常按税前收入审核。本计算器对税后收入应用36%的上限，因此结果更为保守。" },
      { question: "数据从哪里来？", answer: "来自各国统计机构、经合组织（OECD）、欧盟统计局和各国央行。每个数字都标明来源和时间；{c}的利率为{rate}（{period}）。全部来源见“数据与来源”页面。" },
      { question: "我输入的信息会被保存吗？", answer: "不会。收入、储蓄和债务都在您的浏览器中计算，不会发送到服务器。" },
      { question: "{c}采用了哪些假设？", answer: "平均房贷利率{rate}、最低首付{dep}、贷款期限30年。在可调整的项目上，您可以在计算器中修改。" },
      { question: "利率变化影响有多大？", answer: "利率每上升1个百分点，{c}在中位收入下可承受的最高价格约减少{delta}。" },
    ],
  },
};
