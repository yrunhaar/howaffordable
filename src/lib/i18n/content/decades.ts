/** Localized copy for /decades. Numbers come from the data layer; only prose lives here. */
import type { LocaleCode } from "@family/i18n/locales";

export interface DecadesCopy {
  readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
  readonly tableHeading: string; readonly tableText: string; readonly colCountry: string; readonly oecdAverage: string;
  readonly whatHeading: string; readonly whatIntro: string;
  readonly drivers: readonly (readonly [string, string])[];
  readonly easedHeading: string; readonly eased: string;
  readonly readHeading: string; readonly readItems: readonly string[];
  readonly sourcesHeading: string; readonly oecdSource: string; readonly bisSource: string;
}

export const DECADES: Readonly<Record<LocaleCode, DecadesCopy>> = {
  en: {
    title: "Housing affordability since 1990", description: "Price-to-income ratios per decade for the housing markets we cover, plus the OECD average.",
    h1: "Housing affordability: 1990 to today", intro: "For most of the rich world, the same income today buys a fraction of the home it did 35 years ago. Here is what changed, country by country.",
    tableHeading: "Price-to-income, by decade", tableText: "Country median home price divided by country median household income. Higher means harder to afford. The OECD long-term average from 1990 to 2010 was around 4.3×; today most rich countries are well above 6×, with some past 9×.",
    colCountry: "Country", oecdAverage: "OECD average",
    whatHeading: "What happened", whatIntro: "The housing market in most rich countries has detached from local wages. Three big drivers:",
    drivers: [
      ["Restrictive zoning", "kept supply growth below household formation since the 1990s in most rich-country cities. New homes per capita have collapsed."],
      ["Falling interest rates", "from 1990 through 2021 made existing homes more valuable as a financial asset. Same monthly payment, much higher principal."],
      ["Global capital flows", "found supply-constrained cities. London, Sydney, Vancouver, Amsterdam and Auckland all trade at premiums driven partly by non-resident demand."],
    ],
    easedHeading: "Where it eased", eased: "The US was the global outlier: a price drop after the 2008 crash reset US affordability roughly to its 1990 level by 2012, before it climbed again. Japan's 1990 bubble peak (11.6×) was so extreme that even today's 7.8× is below it. Most other rich countries set new affordability lows in 2020-24.",
    readHeading: "How to read this if you are trying to buy",
    readItems: [
      "If your country's ratio is above 6×, the median home is effectively a stretch for the median household. Not your fault.",
      "Family help, a partner's income and longer mortgage terms are now structural, not edge cases.",
      "The math today expects two earners. The 1990s math expected one. That difference is most of the apparent affordability collapse.",
      "Renting is not failure. In several markets (Germany, the Netherlands, Switzerland, Japan) long-term renting is normal and the price-to-rent ratio makes buying questionable.",
    ],
    sourcesHeading: "Sources", oecdSource: "OECD Affordable Housing Database", bisSource: "BIS Selected Property Price Series",
  },
  es: {
    title: "Asequibilidad de la vivienda desde 1990", description: "Relación precio-ingresos por décadas en los mercados que cubrimos, más la media de la OCDE.",
    h1: "Asequibilidad de la vivienda: de 1990 a hoy", intro: "En casi todo el mundo rico, los mismos ingresos compran hoy una fracción de la casa que compraban hace 35 años. Esto es lo que cambió, país por país.",
    tableHeading: "Precio-ingresos, por década", tableText: "Precio mediano de la vivienda dividido entre el ingreso mediano del hogar. Cuanto más alto, más difícil es pagarla. La media de largo plazo de la OCDE entre 1990 y 2010 rondaba 4,3×; hoy la mayoría de los países ricos supera con holgura 6×, y algunos pasan de 9×.",
    colCountry: "País", oecdAverage: "Media OCDE",
    whatHeading: "Qué ocurrió", whatIntro: "El mercado de la vivienda en la mayoría de los países ricos se ha desligado de los salarios locales. Tres factores principales:",
    drivers: [
      ["Zonificación restrictiva", "mantuvo el crecimiento de la oferta por debajo de la formación de hogares desde los años 90 en la mayoría de las ciudades ricas. Las viviendas nuevas por habitante se han hundido."],
      ["Tipos de interés a la baja", "de 1990 a 2021 hicieron que las viviendas existentes valieran más como activo financiero. La misma cuota mensual, un principal mucho mayor."],
      ["Flujos de capital globales", "encontraron ciudades con oferta limitada. Londres, Sídney, Vancouver, Ámsterdam y Auckland cotizan con primas en parte por la demanda de no residentes."],
    ],
    easedHeading: "Dónde mejoró", eased: "EE. UU. fue la excepción mundial: la caída de precios tras la crisis de 2008 llevó la asequibilidad aproximadamente al nivel de 1990 en 2012, antes de volver a subir. El máximo de la burbuja japonesa de 1990 (11,6×) fue tan extremo que incluso el 7,8× actual queda por debajo. La mayoría de los demás países ricos marcaron mínimos de asequibilidad en 2020-24.",
    readHeading: "Cómo leerlo si quieres comprar",
    readItems: [
      "Si la relación de tu país supera 6×, la vivienda mediana es un esfuerzo para el hogar mediano. No es culpa tuya.",
      "La ayuda familiar, los ingresos de la pareja y las hipotecas más largas ya son estructurales, no casos aislados.",
      "Las cuentas de hoy suponen dos sueldos. Las de los años 90 suponían uno. Esa diferencia explica la mayor parte del aparente desplome de la asequibilidad.",
      "Alquilar no es fracasar. En varios mercados (Alemania, Países Bajos, Suiza, Japón) el alquiler de larga duración es normal y la relación precio-alquiler hace dudosa la compra.",
    ],
    sourcesHeading: "Fuentes", oecdSource: "Base de datos de vivienda asequible de la OCDE", bisSource: "Series seleccionadas de precios inmobiliarios del BPI",
  },
  de: {
    title: "Erschwinglichkeit von Wohnraum seit 1990", description: "Preis-Einkommens-Verhältnisse je Jahrzehnt für die abgedeckten Wohnungsmärkte, plus OECD-Durchschnitt.",
    h1: "Erschwinglichkeit von Wohnraum: 1990 bis heute", intro: "In den meisten reichen Ländern kauft dasselbe Einkommen heute nur einen Bruchteil des Hauses von vor 35 Jahren. Das hat sich geändert, Land für Land.",
    tableHeading: "Preis-Einkommens-Verhältnis nach Jahrzehnt", tableText: "Median-Immobilienpreis des Landes geteilt durch das mittlere Haushaltseinkommen. Höher heißt schwerer erschwinglich. Der langfristige OECD-Durchschnitt von 1990 bis 2010 lag bei etwa 4,3×; heute liegen die meisten reichen Länder deutlich über 6×, manche über 9×.",
    colCountry: "Land", oecdAverage: "OECD-Durchschnitt",
    whatHeading: "Was passiert ist", whatIntro: "Der Wohnungsmarkt der meisten reichen Länder hat sich von den örtlichen Löhnen gelöst. Drei Haupttreiber:",
    drivers: [
      ["Restriktive Flächennutzung", "hielt das Angebotswachstum seit den 1990er Jahren in den meisten Städten unter der Haushaltsbildung. Neubauten pro Kopf sind eingebrochen."],
      ["Sinkende Zinsen", "von 1990 bis 2021 machten Bestandsimmobilien als Finanzanlage wertvoller. Gleiche Monatsrate, viel höherer Kaufpreis."],
      ["Globale Kapitalströme", "fanden angebotsknappe Städte. London, Sydney, Vancouver, Amsterdam und Auckland handeln mit Aufschlägen, die teils von Nachfrage Gebietsfremder getrieben sind."],
    ],
    easedHeading: "Wo es sich entspannte", eased: "Die USA waren der globale Ausreißer: Der Preisrückgang nach der Krise 2008 setzte die Erschwinglichkeit bis 2012 ungefähr auf das Niveau von 1990 zurück, danach stieg sie wieder. Japans Blasenhöhepunkt 1990 (11,6×) war so extrem, dass selbst die heutigen 7,8× darunter liegen. Die meisten anderen reichen Länder erreichten 2020-24 neue Tiefstwerte.",
    readHeading: "So lesen Sie das, wenn Sie kaufen wollen",
    readItems: [
      "Liegt das Verhältnis Ihres Landes über 6×, ist die mittlere Immobilie für den mittleren Haushalt ein Kraftakt. Das liegt nicht an Ihnen.",
      "Hilfe der Familie, das Einkommen des Partners und längere Darlehenslaufzeiten sind heute strukturell, keine Ausnahmen.",
      "Die Rechnung von heute setzt zwei Verdienende voraus, die der 1990er einen. Dieser Unterschied erklärt den Großteil des scheinbaren Einbruchs.",
      "Mieten ist kein Scheitern. In mehreren Märkten (Deutschland, Niederlande, Schweiz, Japan) ist langfristiges Mieten normal, und das Preis-Miete-Verhältnis macht den Kauf fraglich.",
    ],
    sourcesHeading: "Quellen", oecdSource: "OECD-Datenbank für bezahlbares Wohnen", bisSource: "BIZ: ausgewählte Immobilienpreisreihen",
  },
  fr: {
    title: "Accessibilité du logement depuis 1990", description: "Rapport prix/revenu par décennie pour les marchés couverts, avec la moyenne de l'OCDE.",
    h1: "Accessibilité du logement : de 1990 à aujourd'hui", intro: "Dans la plupart des pays riches, le même revenu n'achète aujourd'hui qu'une fraction du logement d'il y a 35 ans. Voici ce qui a changé, pays par pays.",
    tableHeading: "Prix/revenu, par décennie", tableText: "Prix médian d'un logement divisé par le revenu médian des ménages. Plus il est élevé, plus l'achat est difficile. La moyenne de long terme de l'OCDE de 1990 à 2010 était d'environ 4,3× ; aujourd'hui la plupart des pays riches dépassent largement 6×, certains 9×.",
    colCountry: "Pays", oecdAverage: "Moyenne OCDE",
    whatHeading: "Ce qui s'est passé", whatIntro: "Le marché du logement de la plupart des pays riches s'est détaché des salaires locaux. Trois grands moteurs :",
    drivers: [
      ["Un urbanisme restrictif", "a maintenu la croissance de l'offre sous la formation des ménages depuis les années 1990 dans la plupart des villes riches. Les logements neufs par habitant se sont effondrés."],
      ["La baisse des taux d'intérêt", "de 1990 à 2021 a rendu les logements existants plus précieux comme actif financier. Même mensualité, capital bien plus élevé."],
      ["Les flux de capitaux mondiaux", "ont trouvé des villes à l'offre contrainte. Londres, Sydney, Vancouver, Amsterdam et Auckland se négocient avec des primes en partie dues à la demande de non-résidents."],
    ],
    easedHeading: "Là où cela s'est détendu", eased: "Les États-Unis sont l'exception : la baisse des prix après la crise de 2008 a ramené l'accessibilité à peu près à son niveau de 1990 en 2012, avant une nouvelle hausse. Le sommet de la bulle japonaise de 1990 (11,6×) était si extrême que même les 7,8× actuels sont en dessous. La plupart des autres pays riches ont atteint des plus bas d'accessibilité en 2020-24.",
    readHeading: "Comment le lire si vous voulez acheter",
    readItems: [
      "Si le ratio de votre pays dépasse 6×, le logement médian est un effort pour le ménage médian. Ce n'est pas votre faute.",
      "L'aide familiale, le revenu du conjoint et des prêts plus longs sont désormais structurels, pas des cas limites.",
      "Le calcul d'aujourd'hui suppose deux revenus, celui des années 1990 en supposait un. Cette différence explique l'essentiel de l'effondrement apparent.",
      "Louer n'est pas un échec. Sur plusieurs marchés (Allemagne, Pays-Bas, Suisse, Japon), la location longue est normale et le rapport prix/loyer rend l'achat discutable.",
    ],
    sourcesHeading: "Sources", oecdSource: "Base de données de l'OCDE sur le logement abordable", bisSource: "Séries de prix immobiliers sélectionnées de la BRI",
  },
  "zh-cn": {
    title: "1990年以来的住房可负担性", description: "我们覆盖的住房市场按年代划分的房价收入比，以及经合组织平均值。",
    h1: "住房可负担性：从1990年到今天", intro: "在大多数富裕国家，同样的收入如今只能买到35年前住房的一小部分。以下按国家说明发生了什么变化。",
    tableHeading: "各年代房价收入比", tableText: "各国房价中位数除以家庭收入中位数，数值越高越难负担。1990至2010年经合组织的长期平均值约为4.3倍；如今大多数富裕国家远高于6倍，部分国家超过9倍。",
    colCountry: "国家", oecdAverage: "经合组织平均",
    whatHeading: "发生了什么", whatIntro: "大多数富裕国家的住房市场已与当地工资脱节，主要有三大原因：",
    drivers: [
      ["严格的土地规划", "自1990年代以来，大多数富裕国家城市的住房供应增速低于家庭增长速度，人均新建住房大幅减少。"],
      ["利率下降", "1990年至2021年间，利率走低使现有住房作为金融资产更有价值。月供相同，本金却高得多。"],
      ["全球资本流动", "涌入供应受限的城市。伦敦、悉尼、温哥华、阿姆斯特丹和奥克兰的房价溢价，部分源于非本地居民的需求。"],
    ],
    easedHeading: "哪里有所缓解", eased: "美国是全球的例外：2008年危机后的房价下跌使美国的可负担性在2012年大致回到1990年的水平，随后再度攀升。日本1990年泡沫顶峰（11.6倍）极其夸张，连今天的7.8倍也低于它。其他大多数富裕国家在2020至2024年创下可负担性新低。",
    readHeading: "如果你想买房，该如何理解",
    readItems: [
      "如果你所在国家的比值高于6倍，中位数住房对中位数家庭而言就是勉强够得着。这不是你的错。",
      "家人资助、伴侣收入和更长的贷款期限如今已是常态，而非个例。",
      "今天的算法默认双收入，1990年代的算法默认单收入。这个差异解释了大部分表面上的可负担性崩塌。",
      "租房不是失败。在德国、荷兰、瑞士、日本等市场，长期租房很普遍，租售比也让买房值得商榷。",
    ],
    sourcesHeading: "来源", oecdSource: "经合组织可负担住房数据库", bisSource: "国际清算银行精选房地产价格序列",
  },
  ja: {
    title: "1990年以降の住宅取得しやすさ", description: "対象とする住宅市場の年代別の価格所得比と、OECD平均。",
    h1: "住宅の取得しやすさ：1990年から現在まで", intro: "多くの先進国で、同じ収入で買える住宅は35年前よりはるかに小さくなっています。国ごとに何が変わったかを見ます。",
    tableHeading: "年代別の価格所得比", tableText: "各国の住宅価格の中央値を世帯所得の中央値で割った値です。高いほど手が届きにくくなります。1990年から2010年のOECD長期平均は約4.3倍でしたが、現在は多くの先進国が6倍を大きく超え、9倍を超える国もあります。",
    colCountry: "国", oecdAverage: "OECD平均",
    whatHeading: "何が起きたのか", whatIntro: "多くの先進国で、住宅市場は地域の賃金から乖離しました。主な要因は3つです。",
    drivers: [
      ["厳しい土地利用規制", "により、1990年代以降、多くの先進国の都市で住宅供給の伸びが世帯形成を下回りました。一人当たりの新築住宅は激減しました。"],
      ["金利の低下", "（1990年から2021年）で、既存住宅は金融資産としての価値が高まりました。月々の返済額が同じでも、元本ははるかに大きくなります。"],
      ["世界的な資本移動", "が供給の限られた都市に向かいました。ロンドン、シドニー、バンクーバー、アムステルダム、オークランドは、非居住者の需要もあって割高になっています。"],
    ],
    easedHeading: "改善した例", eased: "米国は世界的な例外でした。2008年危機後の価格下落で、2012年には取得しやすさがほぼ1990年の水準に戻り、その後再び悪化しました。日本の1990年のバブル頂点（11.6倍）は極端で、現在の7.8倍でもそれを下回ります。他の多くの先進国は2020〜24年に取得しやすさの最低を更新しました。",
    readHeading: "購入を考えている人の読み方",
    readItems: [
      "お住まいの国の比率が6倍を超えるなら、中央値の住宅は中央値の世帯にとって背伸びです。あなたのせいではありません。",
      "家族の援助、パートナーの収入、長めの返済期間は、もはや例外ではなく構造的なものです。",
      "今の計算は共働きを前提とし、1990年代は一人の稼ぎを前提としていました。この差が見かけ上の悪化の大部分です。",
      "賃貸は失敗ではありません。ドイツ、オランダ、スイス、日本など、長期賃貸が普通で、賃料に対する価格比から購入が疑わしい市場もあります。",
    ],
    sourcesHeading: "出典", oecdSource: "OECD 手頃な価格の住宅データベース", bisSource: "BIS 主要不動産価格系列",
  },
  pt: {
    title: "Acessibilidade da habitação desde 1990", description: "Rácio preço/rendimento por década nos mercados que cobrimos, mais a média da OCDE.",
    h1: "Acessibilidade da habitação: de 1990 até hoje", intro: "Na maior parte do mundo rico, o mesmo rendimento compra hoje uma fração da casa que comprava há 35 anos. Eis o que mudou, país a país.",
    tableHeading: "Preço/rendimento, por década", tableText: "Preço mediano da habitação dividido pelo rendimento mediano das famílias. Quanto mais alto, mais difícil de pagar. A média de longo prazo da OCDE entre 1990 e 2010 era de cerca de 4,3×; hoje a maioria dos países ricos está bem acima de 6×, alguns acima de 9×.",
    colCountry: "País", oecdAverage: "Média da OCDE",
    whatHeading: "O que aconteceu", whatIntro: "O mercado da habitação na maioria dos países ricos desligou-se dos salários locais. Três grandes fatores:",
    drivers: [
      ["Um ordenamento restritivo", "manteve o crescimento da oferta abaixo da formação de famílias desde os anos 1990 na maioria das cidades ricas. As casas novas por habitante colapsaram."],
      ["A descida das taxas de juro", "de 1990 a 2021 tornou as casas existentes mais valiosas como ativo financeiro. A mesma prestação mensal, um capital muito maior."],
      ["Os fluxos globais de capital", "encontraram cidades com oferta limitada. Londres, Sydney, Vancouver, Amesterdão e Auckland negoceiam com prémios, em parte devido à procura de não residentes."],
    ],
    easedHeading: "Onde melhorou", eased: "Os EUA foram a exceção mundial: a queda de preços após a crise de 2008 repôs a acessibilidade aproximadamente no nível de 1990 em 2012, antes de voltar a subir. O pico da bolha japonesa de 1990 (11,6×) foi tão extremo que mesmo os 7,8× de hoje ficam abaixo. A maioria dos outros países ricos registou mínimos de acessibilidade em 2020-24.",
    readHeading: "Como ler isto se quer comprar",
    readItems: [
      "Se o rácio do seu país for superior a 6×, a casa mediana é um esforço para a família mediana. A culpa não é sua.",
      "A ajuda da família, o rendimento do parceiro e prazos de crédito mais longos já são estruturais, não casos raros.",
      "A conta de hoje pressupõe dois rendimentos, a dos anos 1990 pressupunha um. Essa diferença explica a maior parte do aparente colapso.",
      "Arrendar não é falhar. Em vários mercados (Alemanha, Países Baixos, Suíça, Japão) o arrendamento prolongado é normal e o rácio preço/renda torna a compra discutível.",
    ],
    sourcesHeading: "Fontes", oecdSource: "Base de dados da OCDE sobre habitação acessível", bisSource: "Séries selecionadas de preços imobiliários do BIS",
  },
  it: {
    title: "Accessibilità della casa dal 1990", description: "Rapporto prezzo/reddito per decennio nei mercati coperti, più la media OCSE.",
    h1: "Accessibilità della casa: dal 1990 a oggi", intro: "Nella maggior parte del mondo ricco, lo stesso reddito oggi compra una frazione della casa di 35 anni fa. Ecco cosa è cambiato, paese per paese.",
    tableHeading: "Prezzo/reddito, per decennio", tableText: "Prezzo mediano delle case diviso per il reddito mediano delle famiglie. Più è alto, più è difficile permettersela. La media OCSE di lungo periodo dal 1990 al 2010 era circa 4,3×; oggi la maggior parte dei paesi ricchi è ben oltre 6×, alcuni oltre 9×.",
    colCountry: "Paese", oecdAverage: "Media OCSE",
    whatHeading: "Cosa è successo", whatIntro: "Il mercato immobiliare nella maggior parte dei paesi ricchi si è staccato dai salari locali. Tre fattori principali:",
    drivers: [
      ["Una pianificazione restrittiva", "ha tenuto la crescita dell'offerta sotto la formazione di nuove famiglie dagli anni Novanta nella maggior parte delle città ricche. Le case nuove pro capite sono crollate."],
      ["Il calo dei tassi di interesse", "dal 1990 al 2021 ha reso le case esistenti più preziose come attività finanziaria. Stessa rata mensile, capitale molto più alto."],
      ["I flussi di capitale globali", "hanno trovato città con offerta limitata. Londra, Sydney, Vancouver, Amsterdam e Auckland hanno prezzi con premi dovuti in parte alla domanda di non residenti."],
    ],
    easedHeading: "Dove si è attenuato", eased: "Gli Stati Uniti sono stati l'eccezione globale: il calo dei prezzi dopo la crisi del 2008 ha riportato l'accessibilità più o meno al livello del 1990 nel 2012, prima di una nuova salita. Il picco della bolla giapponese del 1990 (11,6×) fu così estremo che anche il 7,8× di oggi è inferiore. La maggior parte degli altri paesi ricchi ha toccato nuovi minimi nel 2020-24.",
    readHeading: "Come leggerlo se vuoi comprare",
    readItems: [
      "Se il rapporto del tuo paese supera 6×, la casa mediana è uno sforzo per la famiglia mediana. Non è colpa tua.",
      "L'aiuto della famiglia, il reddito del partner e mutui più lunghi sono ormai strutturali, non casi limite.",
      "Il calcolo di oggi presuppone due redditi, quello degli anni Novanta ne presupponeva uno. Questa differenza spiega gran parte del crollo apparente.",
      "Affittare non è un fallimento. In diversi mercati (Germania, Paesi Bassi, Svizzera, Giappone) l'affitto a lungo termine è normale e il rapporto prezzo/affitto rende discutibile l'acquisto.",
    ],
    sourcesHeading: "Fonti", oecdSource: "Database OCSE sull'edilizia abitativa accessibile", bisSource: "Serie selezionate dei prezzi immobiliari della BRI",
  },
};
