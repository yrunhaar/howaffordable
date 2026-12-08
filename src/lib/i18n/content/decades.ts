/** Localized copy for /decades. Numbers come from the data layer; only prose lives here. Every statement is definitional or points at the cited sources; no uncited figures. */
import type { LocaleCode } from "@family/i18n/locales";

export interface DecadesCopy {
  readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
  readonly tableHeading: string; readonly tableText: string; readonly colCountry: string; readonly oecdAverage: string;
  readonly whatHeading: string; readonly whatIntro: string;
  readonly drivers: readonly (readonly [string, string])[];
  readonly readHeading: string; readonly readItems: readonly string[];
  readonly sourcesHeading: string; readonly oecdSource: string; readonly bisSource: string;
}

export const DECADES: Readonly<Record<LocaleCode, DecadesCopy>> = {
  "en": {
    "title": "Housing affordability since 1990",
    "description": "Price-to-income ratios by decade for the countries covered, built on the OECD house price-to-income index.",
    "h1": "Housing affordability: 1990 to today",
    "intro": "How the ratio of home prices to household income has moved over the decades in each country covered, built from public statistics.",
    "tableHeading": "Price-to-income, by decade",
    "tableText": "Each cell scales the country's current price-to-income ratio by the OECD house price-to-income index, using the nearest year at or before the decade shown. Higher means homes cost more years of income. Price and income definitions differ by country.",
    "colCountry": "Country",
    "oecdAverage": "Average of countries shown",
    "whatHeading": "How to read the table",
    "whatIntro": "Three things to keep in mind:",
    "drivers": [
      [
        "Definitions differ",
        "The price and income measures behind each country's ratio are not identical, so compare a country with its own past more than with other countries."
      ],
      [
        "It is not a payment",
        "The ratio leaves out mortgage rates, deposits and upfront costs, so it describes price pressure, not what a mortgage costs each month."
      ],
      [
        "Nearest year",
        "Each cell uses the closest available year at or before the decade. A dash means the source has no value that early."
      ]
    ],
    "readHeading": "How to use it if you are trying to buy",
    "readItems": [
      "Look at your country's own trend first: a rising ratio means homes cost more years of income than before.",
      "Pair the ratio with the monthly cost. The guide on mortgage rates shows how a rate change moves the payment on the same house.",
      "Open the country page for the price source, the income source and the year behind each figure."
    ],
    "sourcesHeading": "Sources",
    "oecdSource": "OECD Data Explorer: house price indicators",
    "bisSource": "BIS Selected Property Price Series"
  },
  "es": {
    "title": "Asequibilidad de la vivienda desde 1990",
    "description": "Relación precio-ingresos por décadas en los países cubiertos, basada en el índice de precio de la vivienda sobre ingresos de la OCDE.",
    "h1": "Asequibilidad de la vivienda: de 1990 a hoy",
    "intro": "Cómo ha evolucionado a lo largo de las décadas la relación entre el precio de la vivienda y los ingresos del hogar en cada país cubierto, a partir de estadísticas públicas.",
    "tableHeading": "Precio-ingresos, por década",
    "tableText": "Cada celda ajusta la relación precio-ingresos actual del país con el índice de precio de la vivienda sobre ingresos de la OCDE, usando el año más cercano igual o anterior a la década. Cuanto más alto, más años de ingresos cuesta una vivienda. Las definiciones de precio e ingresos varían según el país.",
    "colCountry": "País",
    "oecdAverage": "Media de los países mostrados",
    "whatHeading": "Cómo leer la tabla",
    "whatIntro": "Tres cosas que conviene tener presentes:",
    "drivers": [
      [
        "Las definiciones difieren",
        "Las medidas de precio e ingresos detrás de la relación de cada país no son idénticas, así que conviene comparar un país con su propio pasado más que con otros países."
      ],
      [
        "No es una cuota",
        "La relación no incluye los tipos de interés, la entrada ni los costes iniciales; describe la presión de los precios, no lo que cuesta cada mes una hipoteca."
      ],
      [
        "Año más cercano",
        "Cada celda usa el año disponible más cercano, igual o anterior a la década. Un guion significa que la fuente no tiene un valor tan temprano."
      ]
    ],
    "readHeading": "Cómo usarla si quieres comprar",
    "readItems": [
      "Mira primero la tendencia de tu propio país: una relación creciente significa que la vivienda cuesta más años de ingresos que antes.",
      "Combina la relación con el coste mensual. La guía sobre tipos hipotecarios muestra cómo un cambio de tipo mueve la cuota de la misma vivienda.",
      "Abre la página del país para ver la fuente del precio, la fuente de los ingresos y el año de cada cifra."
    ],
    "sourcesHeading": "Fuentes",
    "oecdSource": "OECD Data Explorer: indicadores de precios de la vivienda",
    "bisSource": "BIS: series seleccionadas de precios inmobiliarios"
  },
  "de": {
    "title": "Wohnerschwinglichkeit seit 1990",
    "description": "Preis-Einkommens-Verhältnisse nach Jahrzehnten für die abgedeckten Länder, auf Basis des OECD-Index für Hauspreise im Verhältnis zum Einkommen.",
    "h1": "Wohnerschwinglichkeit: von 1990 bis heute",
    "intro": "Wie sich das Verhältnis von Immobilienpreisen zum Haushaltseinkommen in den abgedeckten Ländern über die Jahrzehnte entwickelt hat, auf Grundlage öffentlicher Statistiken.",
    "tableHeading": "Preis-Einkommens-Verhältnis nach Jahrzehnt",
    "tableText": "Jede Zelle skaliert das aktuelle Preis-Einkommens-Verhältnis des Landes mit dem OECD-Index für Hauspreise im Verhältnis zum Einkommen, und zwar mit dem nächstgelegenen Jahr bis einschließlich des gezeigten Jahrzehnts. Höher bedeutet, dass ein Haus mehr Jahreseinkommen kostet. Die Definitionen von Preis und Einkommen unterscheiden sich je nach Land.",
    "colCountry": "Land",
    "oecdAverage": "Durchschnitt der gezeigten Länder",
    "whatHeading": "So lesen Sie die Tabelle",
    "whatIntro": "Drei Dinge sollten Sie beachten:",
    "drivers": [
      [
        "Definitionen unterscheiden sich",
        "Die Preis- und Einkommensmaße hinter dem Verhältnis eines Landes sind nicht identisch. Vergleichen Sie ein Land deshalb eher mit seiner eigenen Vergangenheit als mit anderen Ländern."
      ],
      [
        "Keine Monatsrate",
        "Das Verhältnis lässt Zinsen, Eigenkapital und Nebenkosten außen vor. Es beschreibt den Preisdruck, nicht die monatliche Belastung durch ein Darlehen."
      ],
      [
        "Nächstes Jahr",
        "Jede Zelle nutzt das nächstgelegene verfügbare Jahr bis einschließlich des Jahrzehnts. Ein Strich bedeutet, dass die Quelle so früh keinen Wert hat."
      ]
    ],
    "readHeading": "So nutzen Sie es, wenn Sie kaufen möchten",
    "readItems": [
      "Schauen Sie zuerst auf den Verlauf Ihres eigenen Landes: Ein steigendes Verhältnis heißt, dass Wohneigentum mehr Jahreseinkommen kostet als früher.",
      "Kombinieren Sie das Verhältnis mit der monatlichen Belastung. Der Ratgeber zu Hypothekenzinsen zeigt, wie eine Zinsänderung die Rate für dasselbe Haus verändert.",
      "Öffnen Sie die Länderseite für Preisquelle, Einkommensquelle und Jahr hinter jeder Zahl."
    ],
    "sourcesHeading": "Quellen",
    "oecdSource": "OECD Data Explorer: Hauspreisindikatoren",
    "bisSource": "BIS: ausgewählte Immobilienpreisreihen"
  },
  "fr": {
    "title": "L'accessibilité du logement depuis 1990",
    "description": "Rapport prix/revenu par décennie pour les pays couverts, à partir de l'indice OCDE du prix des logements rapporté au revenu.",
    "h1": "Accessibilité du logement : de 1990 à aujourd'hui",
    "intro": "Comment le rapport entre le prix des logements et le revenu des ménages a évolué au fil des décennies dans chaque pays couvert, à partir de statistiques publiques.",
    "tableHeading": "Rapport prix/revenu, par décennie",
    "tableText": "Chaque cellule met à l'échelle le rapport prix/revenu actuel du pays avec l'indice OCDE du prix des logements rapporté au revenu, en prenant l'année la plus proche située au plus tard dans la décennie affichée. Plus le chiffre est élevé, plus un logement coûte d'années de revenu. Les définitions du prix et du revenu varient selon les pays.",
    "colCountry": "Pays",
    "oecdAverage": "Moyenne des pays affichés",
    "whatHeading": "Comment lire le tableau",
    "whatIntro": "Trois points à garder en tête :",
    "drivers": [
      [
        "Des définitions différentes",
        "Les mesures de prix et de revenu derrière le rapport de chaque pays ne sont pas identiques ; mieux vaut comparer un pays à son propre passé qu'aux autres pays."
      ],
      [
        "Ce n'est pas une mensualité",
        "Le rapport ignore les taux d'intérêt, l'apport et les frais initiaux : il décrit la pression sur les prix, pas ce que coûte un prêt chaque mois."
      ],
      [
        "Année la plus proche",
        "Chaque cellule utilise l'année disponible la plus proche, au plus tard dans la décennie. Un tiret signifie que la source n'a pas de valeur aussi ancienne."
      ]
    ],
    "readHeading": "Comment l'utiliser si vous voulez acheter",
    "readItems": [
      "Regardez d'abord la tendance de votre propre pays : un rapport en hausse signifie qu'un logement coûte plus d'années de revenu qu'avant.",
      "Associez le rapport à la charge mensuelle. Le guide sur les taux de crédit montre comment une variation du taux modifie la mensualité pour le même bien.",
      "Ouvrez la page du pays pour voir la source du prix, la source du revenu et l'année derrière chaque chiffre."
    ],
    "sourcesHeading": "Sources",
    "oecdSource": "OECD Data Explorer : indicateurs des prix du logement",
    "bisSource": "BIS : séries sélectionnées de prix immobiliers"
  },
  "zh-cn": {
    "title": "1990年以来的住房可负担性",
    "description": "所涉国家按年代划分的房价收入比，基于经合组织（OECD）房价收入比指数。",
    "h1": "住房可负担性：从1990年到今天",
    "intro": "基于公开统计数据，呈现所涉各国房价与家庭收入之比在各个年代的变化。",
    "tableHeading": "各年代房价收入比",
    "tableText": "每个单元格以该国当前的房价收入比为基准，按经合组织房价收入比指数换算，取不晚于所示年代的最近年份。数值越高，买房所需的年收入越多。各国对价格和收入的定义有所不同。",
    "colCountry": "国家",
    "oecdAverage": "所列国家平均值",
    "whatHeading": "如何阅读此表",
    "whatIntro": "请注意三点：",
    "drivers": [
      [
        "定义不同",
        "各国比值背后的价格和收入口径并不完全一致，因此与其横向比较不同国家，不如把一个国家与它自己的过去对比。"
      ],
      [
        "它不是月供",
        "该比值不包含利率、首付和前期费用，反映的是房价压力，而不是每月的按揭支出。"
      ],
      [
        "取最近年份",
        "每个单元格使用不晚于该年代的最近可用年份。破折号表示数据来源在那么早的年份没有数值。"
      ]
    ],
    "readHeading": "如果你打算买房，如何使用",
    "readItems": [
      "先看你所在国家自身的趋势：比值上升意味着买房所需的年收入比以前更多。",
      "把比值与月供结合起来看。按揭利率指南说明了利率变化如何改变同一套房子的月供。",
      "打开国家页面，可以查看每个数字背后的价格来源、收入来源和年份。"
    ],
    "sourcesHeading": "数据来源",
    "oecdSource": "OECD Data Explorer：房价指标",
    "bisSource": "国际清算银行（BIS）精选房地产价格序列"
  },
  "ja": {
    "title": "1990年以降の住宅の取得しやすさ",
    "description": "対象国の価格所得比を10年ごとに示します。OECDの住宅価格・所得比指数に基づいています。",
    "h1": "住宅の取得しやすさ：1990年から現在まで",
    "intro": "公的統計をもとに、対象各国で住宅価格と世帯所得の比が10年ごとにどう推移してきたかを示します。",
    "tableHeading": "10年ごとの価格所得比",
    "tableText": "各セルは、その国の現在の価格所得比をOECDの住宅価格・所得比指数で調整したもので、表示する年代以前で最も近い年の値を使っています。数値が高いほど、住宅の購入に必要な年収の年数が長くなります。価格と所得の定義は国ごとに異なります。",
    "colCountry": "国",
    "oecdAverage": "表示国の平均",
    "whatHeading": "表の読み方",
    "whatIntro": "次の3点にご注意ください。",
    "drivers": [
      [
        "定義が異なる",
        "各国の比率の元になる価格と所得の指標は同一ではありません。他国と比べるより、その国自身の過去と比べるほうが適切です。"
      ],
      [
        "月々の返済額ではない",
        "この比率には金利、頭金、初期費用が含まれません。示すのは価格の圧力であり、住宅ローンの毎月の負担ではありません。"
      ],
      [
        "最も近い年",
        "各セルは、その年代以前で利用できる最も近い年の値です。ダッシュは、その時期の値が出典にないことを示します。"
      ]
    ],
    "readHeading": "購入を考えている方の使い方",
    "readItems": [
      "まず自国の推移を見てください。比率が上がっていれば、以前より多くの年収が住宅の購入に必要になっています。",
      "比率と月々の負担を合わせて見ましょう。住宅ローン金利のガイドでは、金利の変化が同じ住宅の返済額をどう変えるかを説明しています。",
      "各数値の価格の出典、所得の出典、年は国別ページで確認できます。"
    ],
    "sourcesHeading": "出典",
    "oecdSource": "OECD Data Explorer：住宅価格指標",
    "bisSource": "BIS 不動産価格統計（主要系列）"
  },
  "pt": {
    "title": "Acessibilidade da habitação desde 1990",
    "description": "Rácio preço/rendimento por década nos países abrangidos, com base no índice da OCDE de preços da habitação face ao rendimento.",
    "h1": "Acessibilidade da habitação: de 1990 até hoje",
    "intro": "Como evoluiu, ao longo das décadas, o rácio entre o preço das casas e o rendimento das famílias em cada país abrangido, com base em estatísticas públicas.",
    "tableHeading": "Rácio preço/rendimento, por década",
    "tableText": "Cada célula ajusta o rácio preço/rendimento atual do país com o índice da OCDE de preços da habitação face ao rendimento, usando o ano mais próximo, igual ou anterior à década indicada. Quanto mais alto, mais anos de rendimento custa uma casa. As definições de preço e de rendimento variam consoante o país.",
    "colCountry": "País",
    "oecdAverage": "Média dos países apresentados",
    "whatHeading": "Como ler a tabela",
    "whatIntro": "Três pontos a ter em conta:",
    "drivers": [
      [
        "As definições diferem",
        "As medidas de preço e de rendimento por trás do rácio de cada país não são idênticas; convém comparar um país com o seu próprio passado mais do que com outros países."
      ],
      [
        "Não é uma prestação",
        "O rácio não inclui taxas de juro, entrada nem custos iniciais; descreve a pressão sobre os preços, não o que custa mensalmente um crédito à habitação."
      ],
      [
        "Ano mais próximo",
        "Cada célula usa o ano disponível mais próximo, igual ou anterior à década. Um travessão significa que a fonte não tem valor tão cedo."
      ]
    ],
    "readHeading": "Como usar se pretende comprar",
    "readItems": [
      "Veja primeiro a tendência do seu próprio país: um rácio a subir significa que uma casa custa mais anos de rendimento do que antes.",
      "Combine o rácio com o custo mensal. O guia sobre taxas de juro mostra como uma variação da taxa altera a prestação da mesma casa.",
      "Abra a página do país para ver a fonte do preço, a fonte do rendimento e o ano por trás de cada valor."
    ],
    "sourcesHeading": "Fontes",
    "oecdSource": "OECD Data Explorer: indicadores de preços da habitação",
    "bisSource": "BIS: séries selecionadas de preços de imóveis"
  },
  "it": {
    "title": "Accessibilità degli alloggi dal 1990",
    "description": "Rapporto prezzo/reddito per decennio nei paesi coperti, basato sull'indice OCSE dei prezzi delle case rispetto al reddito.",
    "h1": "Accessibilità degli alloggi: dal 1990 a oggi",
    "intro": "Come si è evoluto nei decenni il rapporto tra prezzo delle case e reddito delle famiglie in ciascun paese coperto, sulla base di statistiche pubbliche.",
    "tableHeading": "Rapporto prezzo/reddito, per decennio",
    "tableText": "Ogni cella riscala il rapporto prezzo/reddito attuale del paese con l'indice OCSE dei prezzi delle case rispetto al reddito, usando l'anno più vicino uguale o precedente al decennio indicato. Più è alto, più anni di reddito costa una casa. Le definizioni di prezzo e reddito variano da paese a paese.",
    "colCountry": "Paese",
    "oecdAverage": "Media dei paesi mostrati",
    "whatHeading": "Come leggere la tabella",
    "whatIntro": "Tre cose da tenere presenti:",
    "drivers": [
      [
        "Le definizioni differiscono",
        "Le misure di prezzo e di reddito alla base del rapporto di ciascun paese non sono identiche: conviene confrontare un paese con il proprio passato più che con altri paesi."
      ],
      [
        "Non è una rata",
        "Il rapporto non include tassi di interesse, anticipo e costi iniziali: descrive la pressione sui prezzi, non quanto costa ogni mese un mutuo."
      ],
      [
        "Anno più vicino",
        "Ogni cella usa l'anno disponibile più vicino, uguale o precedente al decennio. Un trattino indica che la fonte non ha un valore così indietro nel tempo."
      ]
    ],
    "readHeading": "Come usarlo se vuoi comprare",
    "readItems": [
      "Guarda prima l'andamento del tuo paese: un rapporto in crescita significa che una casa costa più anni di reddito di prima.",
      "Abbina il rapporto alla spesa mensile. La guida sui tassi dei mutui mostra come una variazione del tasso cambia la rata della stessa casa.",
      "Apri la pagina del paese per vedere la fonte del prezzo, la fonte del reddito e l'anno dietro ogni cifra."
    ],
    "sourcesHeading": "Fonti",
    "oecdSource": "OECD Data Explorer: indicatori dei prezzi delle case",
    "bisSource": "BIS: serie selezionate dei prezzi immobiliari"
  }
};
