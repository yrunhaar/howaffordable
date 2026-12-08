/** Localized copy for /mortgage-types. Only statements backed by the two cited sources are made; country-by-country fixing periods were removed until each has an official source. */
import type { LocaleCode } from "@family/i18n/locales";

export interface MortgageTypesCopy {
  readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
  readonly meansHeading: string; readonly means: readonly (readonly [string, string])[]; readonly calcNote: string;
  readonly sourcesHeading: string; readonly cfpb: string; readonly pmms: string;
}

export const MORTGAGE_TYPES: Readonly<Record<LocaleCode, MortgageTypesCopy>> = {
  "en": {
    "title": "Fixed and adjustable mortgages",
    "description": "What fixed-rate and adjustable-rate mortgages are, and why the length of the fixed period decides how much rate risk the borrower carries.",
    "h1": "Fixed and adjustable mortgages",
    "intro": "The same monthly payment can carry very different rate risk, depending on how long the rate is fixed. This page explains the terms. Country-by-country fixing periods are left out until each can be tied to an official source.",
    "meansHeading": "What the type of rate means for affordability",
    "means": [
      [
        "Fixed rate:",
        "the rate is set when you take the loan and does not change for the fixed term [1]. In the United States the weekly Freddie Mac survey tracks the average 30-year fixed rate [2]."
      ],
      [
        "Adjustable rate:",
        "the rate may go up or down. It often starts lower than a fixed rate and holds for a set period, then changes at regular intervals, so the payment is likely to rise when rates rise [1]."
      ],
      [
        "Reset risk:",
        "an affordability figure taken at today's rate says little about what you will pay after a reset. Test the payment at a rate one or two points higher before you choose an adjustable loan."
      ]
    ],
    "calcNote": "The howaffordable.org calculator uses a 30-year amortization at the country's current average rate. That is a reasonable headline, but it does not capture renewal or reset risk.",
    "sourcesHeading": "Sources",
    "cfpb": "Consumer Financial Protection Bureau: fixed-rate versus adjustable-rate mortgages",
    "pmms": "Freddie Mac: Primary Mortgage Market Survey (PMMS)"
  },
  "es": {
    "title": "Hipotecas de tipo fijo y variable",
    "description": "Qué son las hipotecas de tipo fijo y de tipo variable, y por qué la duración del periodo fijo determina cuánto riesgo de tipos asume el prestatario.",
    "h1": "Hipotecas de tipo fijo y variable",
    "intro": "La misma cuota mensual puede conllevar un riesgo de tipos muy distinto según cuánto tiempo esté fijado el tipo. Esta página explica los términos. Los periodos de fijación por país se omiten hasta que cada uno pueda respaldarse con una fuente oficial.",
    "meansHeading": "Qué significa el tipo de interés para la asequibilidad",
    "means": [
      [
        "Tipo fijo:",
        "el tipo se establece al contratar el préstamo y no cambia durante el plazo fijado [1]. En Estados Unidos, la encuesta semanal de Freddie Mac recoge el tipo medio a 30 años fijo [2]."
      ],
      [
        "Tipo variable:",
        "el tipo puede subir o bajar. A menudo empieza por debajo de un tipo fijo y se mantiene durante un periodo determinado; después cambia a intervalos regulares, por lo que la cuota probablemente suba cuando suben los tipos [1]."
      ],
      [
        "Riesgo de revisión:",
        "una cifra de asequibilidad calculada con el tipo de hoy dice poco de lo que pagarás tras una revisión. Prueba la cuota con un tipo uno o dos puntos más alto antes de elegir un préstamo variable."
      ]
    ],
    "calcNote": "La calculadora de howaffordable.org usa una amortización a 30 años al tipo medio actual del país. Es una referencia razonable, pero no recoge el riesgo de renovación ni de revisión.",
    "sourcesHeading": "Fuentes",
    "cfpb": "Consumer Financial Protection Bureau: hipotecas de tipo fijo frente a tipo variable",
    "pmms": "Freddie Mac: Primary Mortgage Market Survey (PMMS)"
  },
  "de": {
    "title": "Hypotheken mit festem und variablem Zins",
    "description": "Was Hypotheken mit festem und variablem Zins sind und warum die Länge der Zinsbindung bestimmt, wie viel Zinsrisiko der Kreditnehmer trägt.",
    "h1": "Hypotheken mit festem und variablem Zins",
    "intro": "Dieselbe Monatsrate kann je nach Länge der Zinsbindung ein sehr unterschiedliches Zinsrisiko bergen. Diese Seite erklärt die Begriffe. Zinsbindungen einzelner Länder bleiben außen vor, bis sie sich jeweils mit einer amtlichen Quelle belegen lassen.",
    "meansHeading": "Was die Zinsart für die Erschwinglichkeit bedeutet",
    "means": [
      [
        "Fester Zins:",
        "Der Zins wird bei Vertragsabschluss festgelegt und ändert sich während der Bindungsfrist nicht [1]. In den USA erfasst die wöchentliche Umfrage von Freddie Mac den durchschnittlichen Zins für 30-jährige Festzinsdarlehen [2]."
      ],
      [
        "Variabler Zins:",
        "Der Zins kann steigen oder fallen. Oft liegt er anfangs unter einem Festzins und gilt für einen festen Zeitraum, danach ändert er sich in regelmäßigen Abständen, sodass die Rate bei steigenden Zinsen wahrscheinlich zunimmt [1]."
      ],
      [
        "Anpassungsrisiko:",
        "Eine Erschwinglichkeitszahl auf Basis des heutigen Zinses sagt wenig darüber, was Sie nach einer Anpassung zahlen. Testen Sie die Rate mit einem ein bis zwei Punkte höheren Zins, bevor Sie sich für ein variables Darlehen entscheiden."
      ]
    ],
    "calcNote": "Der Rechner von howaffordable.org nutzt eine 30-jährige Tilgung zum aktuellen Durchschnittszins des Landes. Das ist ein brauchbarer Richtwert, erfasst aber weder das Anschluss- noch das Anpassungsrisiko.",
    "sourcesHeading": "Quellen",
    "cfpb": "Consumer Financial Protection Bureau: Festzins- gegenüber variabel verzinsten Hypotheken",
    "pmms": "Freddie Mac: Primary Mortgage Market Survey (PMMS)"
  },
  "fr": {
    "title": "Prêts immobiliers à taux fixe et variable",
    "description": "Ce que sont les prêts immobiliers à taux fixe et à taux variable, et pourquoi la durée de la période fixe détermine le risque de taux supporté par l'emprunteur.",
    "h1": "Prêts immobiliers à taux fixe et variable",
    "intro": "Une même mensualité peut porter un risque de taux très différent selon la durée pendant laquelle le taux est fixé. Cette page explique les termes. Les durées de fixation pays par pays sont laissées de côté tant qu'elles ne peuvent pas être rattachées à une source officielle.",
    "meansHeading": "Ce que le type de taux change pour l'accessibilité",
    "means": [
      [
        "Taux fixe :",
        "le taux est fixé à la souscription du prêt et ne change pas pendant la durée convenue [1]. Aux États-Unis, l'enquête hebdomadaire de Freddie Mac suit le taux moyen des prêts à 30 ans à taux fixe [2]."
      ],
      [
        "Taux variable :",
        "le taux peut monter ou baisser. Il démarre souvent plus bas qu'un taux fixe et se maintient pendant une période donnée, puis évolue à intervalles réguliers : la mensualité risque d'augmenter quand les taux montent [1]."
      ],
      [
        "Risque de révision :",
        "un chiffre d'accessibilité calculé au taux du jour dit peu de choses sur ce que vous paierez après une révision. Testez la mensualité avec un taux supérieur d'un ou deux points avant de choisir un prêt variable."
      ]
    ],
    "calcNote": "Le calculateur de howaffordable.org utilise un amortissement sur 30 ans au taux moyen actuel du pays. C'est une référence raisonnable, mais elle ne tient pas compte du risque de renouvellement ni de révision.",
    "sourcesHeading": "Sources",
    "cfpb": "Consumer Financial Protection Bureau : prêts à taux fixe et à taux variable",
    "pmms": "Freddie Mac : Primary Mortgage Market Survey (PMMS)"
  },
  "zh-cn": {
    "title": "固定利率与浮动利率按揭",
    "description": "什么是固定利率和浮动利率按揭，以及为什么固定期的长短决定借款人承担多少利率风险。",
    "h1": "固定利率与浮动利率按揭",
    "intro": "同样的月供，因利率固定多长时间不同，所承担的利率风险可能大不相同。本页解释相关术语。各国的固定期限暂不列出，待每项都能对应到官方来源后再补充。",
    "meansHeading": "利率类型对可负担性意味着什么",
    "means": [
      [
        "固定利率：",
        "利率在放款时确定，在固定期内不会改变 [1]。在美国，房地美（Freddie Mac）每周调查跟踪30年期固定利率的平均水平 [2]。"
      ],
      [
        "浮动利率：",
        "利率可能上升也可能下降。它往往起步比固定利率低，并在一段时间内保持不变，之后按固定间隔调整，因此利率上升时月供很可能增加 [1]。"
      ],
      [
        "重定价风险：",
        "按今天利率算出的可负担性数字，很难说明重定价之后你要付多少。选择浮动利率贷款之前，请用高出一到两个百分点的利率测试月供。"
      ]
    ],
    "calcNote": "howaffordable.org 的计算器按该国当前平均利率、30年期等额本息摊还计算。这是合理的参考值，但并未反映续期或重定价风险。",
    "sourcesHeading": "数据来源",
    "cfpb": "美国消费者金融保护局（CFPB）：固定利率与浮动利率按揭",
    "pmms": "房地美（Freddie Mac）：Primary Mortgage Market Survey（PMMS）"
  },
  "ja": {
    "title": "固定金利と変動金利の住宅ローン",
    "description": "固定金利と変動金利の住宅ローンとは何か、そして固定期間の長さが借り手の負う金利リスクをどう左右するかを説明します。",
    "h1": "固定金利と変動金利の住宅ローン",
    "intro": "毎月の返済額が同じでも、金利がどれだけの期間固定されるかによって、金利リスクは大きく変わります。このページでは用語を説明します。国別の固定期間は、公的な出典で裏付けられるまで掲載していません。",
    "meansHeading": "金利タイプが取得しやすさに意味すること",
    "means": [
      [
        "固定金利：",
        "金利は借入時に決まり、固定期間中は変わりません [1]。米国では、フレディマックの週次調査が30年固定金利の平均を追っています [2]。"
      ],
      [
        "変動金利：",
        "金利は上がることも下がることもあります。固定金利より低い水準で始まり、一定期間は据え置かれ、その後は定期的に見直されるため、金利が上がると返済額も増える可能性が高くなります [1]。"
      ],
      [
        "金利見直しのリスク：",
        "今日の金利で計算した取得しやすさの数字では、見直し後にいくら払うかはわかりません。変動金利のローンを選ぶ前に、金利が1〜2ポイント高い場合の返済額を試算してください。"
      ]
    ],
    "calcNote": "howaffordable.org の計算機は、その国の現在の平均金利で30年の元利均等返済を前提にしています。目安としては妥当ですが、借り換えや金利見直しのリスクは反映していません。",
    "sourcesHeading": "出典",
    "cfpb": "米国消費者金融保護局（CFPB）：固定金利と変動金利の住宅ローン",
    "pmms": "フレディマック：Primary Mortgage Market Survey（PMMS）"
  },
  "pt": {
    "title": "Créditos à habitação de taxa fixa e variável",
    "description": "O que são os créditos à habitação de taxa fixa e de taxa variável, e porque é que a duração do período fixo determina o risco de taxa que o mutuário assume.",
    "h1": "Créditos à habitação de taxa fixa e variável",
    "intro": "A mesma prestação mensal pode implicar um risco de taxa muito diferente, consoante o tempo durante o qual a taxa fica fixa. Esta página explica os termos. Os períodos de fixação por país ficam de fora até poderem ser ligados a uma fonte oficial.",
    "meansHeading": "O que o tipo de taxa significa para a acessibilidade",
    "means": [
      [
        "Taxa fixa:",
        "a taxa é definida quando contrata o crédito e não muda durante o prazo fixado [1]. Nos Estados Unidos, o inquérito semanal da Freddie Mac acompanha a taxa média a 30 anos fixa [2]."
      ],
      [
        "Taxa variável:",
        "a taxa pode subir ou descer. Costuma começar abaixo de uma taxa fixa e manter-se durante um período definido; depois muda a intervalos regulares, pelo que a prestação tende a subir quando as taxas sobem [1]."
      ],
      [
        "Risco de revisão:",
        "um valor de acessibilidade calculado à taxa de hoje diz pouco sobre o que pagará após uma revisão. Teste a prestação com uma taxa um ou dois pontos mais alta antes de escolher um crédito variável."
      ]
    ],
    "calcNote": "A calculadora de howaffordable.org usa uma amortização a 30 anos à taxa média atual do país. É uma referência razoável, mas não capta o risco de renovação nem de revisão.",
    "sourcesHeading": "Fontes",
    "cfpb": "Consumer Financial Protection Bureau: créditos de taxa fixa versus taxa variável",
    "pmms": "Freddie Mac: Primary Mortgage Market Survey (PMMS)"
  },
  "it": {
    "title": "Mutui a tasso fisso e variabile",
    "description": "Cosa sono i mutui a tasso fisso e a tasso variabile, e perché la durata del periodo fisso determina quanto rischio di tasso porta il mutuatario.",
    "h1": "Mutui a tasso fisso e variabile",
    "intro": "Una stessa rata mensile può comportare un rischio di tasso molto diverso, a seconda di quanto a lungo il tasso resta fisso. Questa pagina spiega i termini. I periodi di fissazione paese per paese non sono riportati finché non si possono collegare a una fonte ufficiale.",
    "meansHeading": "Cosa significa il tipo di tasso per l'accessibilità",
    "means": [
      [
        "Tasso fisso:",
        "il tasso è stabilito alla firma del mutuo e non cambia per tutto il periodo fissato [1]. Negli Stati Uniti l'indagine settimanale di Freddie Mac rileva il tasso medio dei mutui fissi a 30 anni [2]."
      ],
      [
        "Tasso variabile:",
        "il tasso può salire o scendere. Spesso parte più in basso di un tasso fisso e resta invariato per un periodo stabilito; poi cambia a intervalli regolari, quindi la rata tende ad aumentare quando i tassi salgono [1]."
      ],
      [
        "Rischio di revisione:",
        "un dato di accessibilità calcolato al tasso di oggi dice poco su quanto pagherai dopo una revisione. Prova la rata con un tasso più alto di uno o due punti prima di scegliere un mutuo variabile."
      ]
    ],
    "calcNote": "Il calcolatore di howaffordable.org usa un ammortamento a 30 anni al tasso medio attuale del paese. È un riferimento ragionevole, ma non coglie il rischio di rinnovo o di revisione.",
    "sourcesHeading": "Fonti",
    "cfpb": "Consumer Financial Protection Bureau: mutui a tasso fisso e a tasso variabile",
    "pmms": "Freddie Mac: Primary Mortgage Market Survey (PMMS)"
  }
};
