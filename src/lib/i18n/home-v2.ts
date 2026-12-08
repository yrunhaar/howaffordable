/** Home page copy added in family v2: hero value line, purpose block and the "other ways to ask" row. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeV2 {
  readonly heroValue: string;
  readonly purposeHeading: string;
  readonly purpose: readonly [string, string];
  readonly learnHeading: string;
  readonly learn: readonly [string, string, string];
  readonly otherWays: string;
  readonly aboutLink: string;
  readonly quoteSource: string;
}

export const HOME_V2: Readonly<Record<LocaleCode, HomeV2>> = {
  en: {
    heroValue: "Enter your income and savings and see what home you could buy in your country, and how that compares with 1990.",
    purposeHeading: "Why this site exists",
    purpose: ["Housing is the biggest purchase most people ever consider, and for a generation it has become the hardest. Yet the debate is full of anecdotes and short on numbers. This site gives you a personal answer and the bigger picture: it applies a standard lending test to your income and savings, shows how long a deposit would take, and compares the typical home in your country with what it cost in 1990 and elsewhere.", "Prices, incomes and interest rates come from official statistics, each with its date, so you can see what changed: not you, but the market around you."],
    learnHeading: "What you will learn",
    learn: ["Roughly how much you could borrow and what price range that opens up.", "How many years of income a typical home costs in your country, then and now.", "How interest rates, deposits and lending rules change the answer."],
    otherWays: "Other ways to ask", aboutLink: "How we measure affordability", quoteSource: "Source",
  },
  de: {
    heroValue: "Geben Sie Einkommen und Ersparnisse ein und sehen Sie, welches Haus Sie in Ihrem Land kaufen könnten und wie das im Vergleich zu 1990 aussieht.",
    purposeHeading: "Warum es diese Seite gibt",
    purpose: ["Wohnen ist die größte Anschaffung, die die meisten je erwägen, und für eine Generation ist sie die schwerste geworden. Die Debatte lebt von Anekdoten und es fehlen Zahlen. Diese Seite liefert eine persönliche Antwort und das größere Bild: Sie wendet einen üblichen Kredittest auf Ihr Einkommen und Ihre Ersparnisse an, zeigt, wie lange die Anzahlung dauert, und vergleicht das typische Haus mit 1990 und mit anderen Ländern.", "Preise, Einkommen und Zinsen stammen aus amtlichen Statistiken, jeweils mit Datum, damit Sie sehen, was sich verändert hat: nicht Sie, sondern der Markt um Sie herum."],
    learnHeading: "Was Sie erfahren",
    learn: ["Grob, wie viel Sie leihen könnten und welcher Preisrahmen sich daraus ergibt.", "Wie viele Jahreseinkommen ein typisches Haus in Ihrem Land kostet, damals und heute.", "Wie Zinsen, Anzahlung und Kreditregeln die Antwort verändern."],
    otherWays: "Andere Wege zur Frage", aboutLink: "So messen wir Erschwinglichkeit", quoteSource: "Quelle",
  },
  es: {
    heroValue: "Introduce tus ingresos y ahorros y mira qué vivienda podrías comprar en tu país y cómo se compara con 1990.",
    purposeHeading: "Por qué existe este sitio",
    purpose: ["La vivienda es la mayor compra que casi todos consideran, y para una generación se ha vuelto la más difícil. Aun así, el debate está lleno de anécdotas y escaso de cifras. Este sitio te da una respuesta personal y el panorama general: aplica una prueba estándar de crédito a tus ingresos y ahorros, muestra cuánto tardaría la entrada y compara la vivienda típica de tu país con 1990 y con otros países.", "Precios, ingresos y tipos de interés proceden de estadísticas oficiales, cada uno con su fecha, para que veas qué cambió: no tú, sino el mercado que te rodea."],
    learnHeading: "Qué aprenderás",
    learn: ["Aproximadamente cuánto podrías pedir y qué rango de precios abre.", "Cuántos años de ingresos cuesta una vivienda típica en tu país, antes y ahora.", "Cómo cambian la respuesta los tipos, las entradas y las reglas de crédito."],
    otherWays: "Otras formas de preguntar", aboutLink: "Cómo medimos la asequibilidad", quoteSource: "Fuente",
  },
  fr: {
    heroValue: "Saisissez votre revenu et votre épargne et voyez quel logement vous pourriez acheter dans votre pays, et ce que cela donne par rapport à 1990.",
    purposeHeading: "Pourquoi ce site existe",
    purpose: ["Le logement est le plus gros achat que la plupart des gens envisagent, et pour une génération il est devenu le plus difficile. Pourtant, le débat regorge d'anecdotes et manque de chiffres. Ce site vous donne une réponse personnelle et la vue d'ensemble : il applique un test de crédit standard à votre revenu et à votre épargne, montre le temps nécessaire pour l'apport et compare le logement type de votre pays avec 1990 et avec d'autres pays.", "Prix, revenus et taux viennent de statistiques officielles, chacun avec sa date, pour que vous voyiez ce qui a changé : pas vous, mais le marché qui vous entoure."],
    learnHeading: "Ce que vous allez apprendre",
    learn: ["À peu près combien vous pourriez emprunter et quelle fourchette de prix cela ouvre.", "Combien d'années de revenu coûte un logement type dans votre pays, hier et aujourd'hui.", "Comment les taux, l'apport et les règles de crédit changent la réponse."],
    otherWays: "D'autres façons de poser la question", aboutLink: "Comment nous mesurons l'accessibilité", quoteSource: "Source",
  },
  it: {
    heroValue: "Inserisci reddito e risparmi e scopri quale casa potresti comprare nel tuo paese e come si confronta con il 1990.",
    purposeHeading: "Perché esiste questo sito",
    purpose: ["La casa è l'acquisto più grande che la maggior parte delle persone considera, e per una generazione è diventato il più difficile. Eppure il dibattito è pieno di aneddoti e povero di numeri. Questo sito offre una risposta personale e il quadro generale: applica un test di credito standard a reddito e risparmi, mostra quanto servirebbe per l'anticipo e confronta la casa tipica del tuo paese con il 1990 e con altri paesi.", "Prezzi, redditi e tassi provengono da statistiche ufficiali, ciascuno con la sua data, così vedi cosa è cambiato: non tu, ma il mercato intorno a te."],
    learnHeading: "Cosa scoprirai",
    learn: ["Più o meno quanto potresti prendere in prestito e quale fascia di prezzo si apre.", "Quanti anni di reddito costa una casa tipica nel tuo paese, ieri e oggi.", "Come tassi, anticipo e regole di credito cambiano la risposta."],
    otherWays: "Altri modi di chiedere", aboutLink: "Come misuriamo l'accessibilità", quoteSource: "Fonte",
  },
  pt: {
    heroValue: "Introduza o seu rendimento e poupanças e veja que casa poderia comprar no seu país e como isso se compara com 1990.",
    purposeHeading: "Porque existe este site",
    purpose: ["A habitação é a maior compra que a maioria das pessoas considera e, para uma geração, tornou-se a mais difícil. Ainda assim, o debate está cheio de anedotas e pobre em números. Este site dá-lhe uma resposta pessoal e o quadro geral: aplica um teste de crédito padrão ao seu rendimento e poupanças, mostra quanto tempo levaria a entrada e compara a casa típica do seu país com 1990 e com outros países.", "Preços, rendimentos e taxas vêm de estatísticas oficiais, cada um com a sua data, para ver o que mudou: não foi você, foi o mercado à sua volta."],
    learnHeading: "O que vai aprender",
    learn: ["Aproximadamente quanto poderia pedir e que faixa de preços isso abre.", "Quantos anos de rendimento custa uma casa típica no seu país, antes e agora.", "Como taxas, entradas e regras de crédito mudam a resposta."],
    otherWays: "Outras formas de perguntar", aboutLink: "Como medimos a acessibilidade", quoteSource: "Fonte",
  },
  ja: {
    heroValue: "収入と貯蓄を入力して、お住まいの国でどんな家が買えるか、1990年と比べてどうかを確かめましょう。",
    purposeHeading: "このサイトがある理由",
    purpose: ["住まいは多くの人が検討する最大の買い物であり、ある世代にとっては最も難しいものになりました。それでも議論は逸話が多く、数字が足りません。このサイトは個人としての答えと全体像を示します。標準的な融資の基準をあなたの収入と貯蓄に当てはめ、頭金にかかる期間を示し、お住まいの国の標準的な住宅を1990年や他の国と比べます。", "価格、所得、金利はすべて公的統計に基づき、時点も明記しています。変わったのはあなたではなく、あなたを取り巻く市場だと分かります。"],
    learnHeading: "分かること",
    learn: ["おおよそいくら借りられ、どの価格帯が買えるか。", "標準的な住宅が年収の何年分か、今と昔で。", "金利、頭金、融資の規則が答えをどう変えるか。"],
    otherWays: "ほかの調べ方", aboutLink: "購入しやすさの測り方", quoteSource: "出典",
  },
  "zh-cn": {
    heroValue: "输入您的收入和储蓄，看看在您所在的国家能买什么样的房子，以及与1990年相比如何。",
    purposeHeading: "为什么有这个网站",
    purpose: ["住房是大多数人考虑的最大一笔支出，对一代人来说也变成了最难的一笔。可是讨论里轶事太多，数字太少。本站给您个人的答案和更大的图景：对您的收入和储蓄应用标准贷款测试，显示攒首付要多久，并把您所在国家的典型住房与1990年及其他国家比较。", "价格、收入和利率均来自官方统计，并标明日期，让您看清变化的是什么：不是您，而是您周围的市场。"],
    learnHeading: "您将了解",
    learn: ["大致能贷多少，以及由此打开的价格区间。", "典型住房在您所在国家相当于几年收入，过去与现在。", "利率、首付和贷款规则如何改变答案。"],
    otherWays: "其他提问方式", aboutLink: "我们如何衡量购房负担", quoteSource: "来源",
  },
};
