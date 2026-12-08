/** Localized labels for generated data strings (price bases, m2 bases, burden bands) and the methodology data section. */
import type { LocaleCode } from "@family/i18n/locales";

export interface DataCopy {
  readonly bands: readonly [string, string, string, string];
  readonly heading: (n: number) => string;
  readonly prose: string;
  readonly perM2Line: (anchor: string, currency: string, period: string, area: number) => string;
  readonly buys: (m2: number, basis: string) => string;
  readonly rolledTo: (from: string, to: string) => string;
  readonly pending: string;
  /** Exact English generated string -> translation. Missing keys fall back to English. */
  readonly basis: Readonly<Record<string, string>>;
}

const K = {
  occ: "average price of existing owner-occupied dwellings",
  one: "average price of one-family houses",
  single: "average price of single-family houses",
  old: "average price per m² of old dwellings in housing companies",
  all: "average price, all dwellings",
  stock: "mean price of residential dwellings (stock)",
  fronts: "median price of houses with 2 or 3 fronts",
  market: "median price of market-based household purchases",
  fam: "median price per m² of family housing sales to households",
  newh: "median sales price of new houses sold",
  dvf: "sales-weighted mean of département median prices per m² (DVF, Etalab; apartments and houses, 2021-2025)",
  det: "sales-weighted mean of price per m² across detached, row and multi-dwelling homes",
  ref: "dwelling price / 80 m2 reference area",
  src: "sourced price per m2",
} as const;

const en: DataCopy = {
  bands: ["Comfortable", "Manageable", "Stretched", "Over limit"],
  heading: (n) => `Data, country by country (${n} countries)`,
  prose: "The price level is anchored to a national statistics office at its latest period. It is then moved forward to the latest period of the OECD house price index: level now = anchor level x index now / index at the anchor period. When the anchor is as recent as the index, it is used unchanged. Income is the latest published median. Where the source is equivalised income per person (Eurostat, OECD), household income is that figure x 1.5, the OECD modified scale for a two-adult household. Deposit sizes are model assumptions, not data. Where a source gives only a price per m² (FI, PT, NO, FR), the dwelling price is that price per m² x a reference floor area of 80 m², a disclosed assumption that is the same for every country. The m² a median household can buy with one year of income needs no such assumption where the source is per m². Countries missing a sourced price level, income or mortgage rate are not published.",
  perM2Line: (a, cur, p, area) => `Price per m² (${a} ${cur}, ${p}) x ${area} m² (reference assumption) = dwelling price.`,
  buys: (m2, b) => `One year of median household income buys ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} rolled to ${t}`,
  pending: "Not published yet (missing sourced data)",
  basis: {},
};

const es: DataCopy = {
  bands: ["Cómodo", "Manejable", "Ajustado", "Sobre el límite"],
  heading: (n) => `Datos país por país (${n} países)`,
  prose: "El nivel de precios se ancla a una oficina nacional de estadística en su último periodo. Después se actualiza hasta el último periodo del índice de precios de la vivienda de la OCDE: nivel actual = nivel ancla x índice actual / índice en el periodo ancla. Si el ancla es tan reciente como el índice, se usa sin cambios. El ingreso es la última mediana publicada. Cuando la fuente es el ingreso equivalente por persona (Eurostat, OCDE), el ingreso del hogar es esa cifra x 1,5, la escala modificada de la OCDE para un hogar de dos adultos. Los tamaños de entrada son supuestos del modelo, no datos. Cuando una fuente solo da un precio por m² (FI, PT, NO, FR), el precio de la vivienda es ese precio por m² x una superficie de referencia de 80 m², un supuesto declarado e igual para todos los países. Los m² que un hogar mediano puede comprar con un año de ingresos no requieren ese supuesto cuando la fuente es por m². Los países sin nivel de precios, ingreso o tipo hipotecario con fuente no se publican.",
  perM2Line: (a, cur, p, area) => `Precio por m² (${a} ${cur}, ${p}) x ${area} m² (supuesto de referencia) = precio de la vivienda.`,
  buys: (m2, b) => `Un año de ingreso mediano del hogar compra ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} actualizado a ${t}`,
  pending: "Aún no publicados (faltan datos con fuente)",
  basis: {
    [K.occ]: "precio medio de viviendas ocupadas por sus propietarios existentes", [K.one]: "precio medio de casas unifamiliares", [K.single]: "precio medio de casas unifamiliares",
    [K.old]: "precio medio por m² de viviendas antiguas en sociedades de vivienda", [K.all]: "precio medio, todas las viviendas", [K.stock]: "precio medio de viviendas residenciales (parque)",
    [K.fronts]: "precio mediano de casas con 2 o 3 fachadas", [K.market]: "precio mediano de compras de hogares en el mercado", [K.fam]: "precio mediano por m² de ventas de vivienda familiar a hogares",
    [K.newh]: "precio mediano de venta de casas nuevas vendidas", [K.dvf]: "media ponderada por ventas de los precios medianos departamentales por m² (DVF, Etalab; pisos y casas, 2021-2025)",
    [K.det]: "media ponderada por ventas del precio por m² en casas aisladas, adosadas y plurifamiliares", [K.ref]: "precio de la vivienda / 80 m2 de superficie de referencia", [K.src]: "precio por m2 con fuente",
  },
};

const de: DataCopy = {
  bands: ["Komfortabel", "Tragbar", "Angespannt", "Über der Grenze"],
  heading: (n) => `Daten, Land für Land (${n} Länder)`,
  prose: "Das Preisniveau ist an ein nationales Statistikamt in dessen jüngster Periode verankert. Anschließend wird es auf die jüngste Periode des OECD-Immobilienpreisindex fortgeschrieben: aktuelles Niveau = Ankerniveau x aktueller Index / Index in der Ankerperiode. Ist der Anker so aktuell wie der Index, wird er unverändert verwendet. Als Einkommen dient der zuletzt veröffentlichte Median. Wo die Quelle das äquivalenzgewichtete Einkommen je Person ist (Eurostat, OECD), ergibt sich das Haushaltseinkommen als dieser Wert x 1,5, die modifizierte OECD-Skala für einen Haushalt mit zwei Erwachsenen. Anzahlungen sind Modellannahmen, keine Daten. Gibt eine Quelle nur einen Preis je m² an (FI, PT, NO, FR), ist der Wohnungspreis dieser Preis je m² x eine Referenzfläche von 80 m², eine offengelegte Annahme, die für alle Länder gleich ist. Die Quadratmeter, die ein Median-Haushalt mit einem Jahreseinkommen kaufen kann, brauchen diese Annahme nicht, wenn die Quelle je m² angibt. Länder ohne belegtes Preisniveau, Einkommen oder Hypothekenzins werden nicht veröffentlicht.",
  perM2Line: (a, cur, p, area) => `Preis je m² (${a} ${cur}, ${p}) x ${area} m² (Referenzannahme) = Wohnungspreis.`,
  buys: (m2, b) => `Ein Jahr Median-Haushaltseinkommen kauft ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} fortgeschrieben auf ${t}`,
  pending: "Noch nicht veröffentlicht (belegte Daten fehlen)",
  basis: {
    [K.occ]: "Durchschnittspreis bestehender selbstgenutzter Wohnungen", [K.one]: "Durchschnittspreis von Einfamilienhäusern", [K.single]: "Durchschnittspreis von Einfamilienhäusern",
    [K.old]: "Durchschnittspreis je m² älterer Wohnungen in Wohnungsgesellschaften", [K.all]: "Durchschnittspreis, alle Wohnungen", [K.stock]: "Durchschnittspreis von Wohnimmobilien (Bestand)",
    [K.fronts]: "Medianpreis von Häusern mit 2 oder 3 Fronten", [K.market]: "Medianpreis marktüblicher Käufe von Privathaushalten", [K.fam]: "Medianpreis je m² bei Verkäufen von Familienwohnraum an Haushalte",
    [K.newh]: "Median-Verkaufspreis verkaufter Neubauhäuser", [K.dvf]: "umsatzgewichteter Mittelwert der Département-Medianpreise je m² (DVF, Etalab; Wohnungen und Häuser, 2021-2025)",
    [K.det]: "umsatzgewichteter Mittelwert des Preises je m² über freistehende Häuser, Reihenhäuser und Mehrfamilienhäuser", [K.ref]: "Wohnungspreis / 80 m2 Referenzfläche", [K.src]: "belegter Preis je m2",
  },
};

const fr: DataCopy = {
  bands: ["Confortable", "Gérable", "Tendu", "Au-delà de la limite"],
  heading: (n) => `Données, pays par pays (${n} pays)`,
  prose: "Le niveau des prix est ancré sur un institut national de statistique à sa dernière période. Il est ensuite prolongé jusqu'à la dernière période de l'indice OCDE des prix des logements : niveau actuel = niveau d'ancrage x indice actuel / indice à la période d'ancrage. Lorsque l'ancrage est aussi récent que l'indice, il est utilisé tel quel. Le revenu est la dernière médiane publiée. Lorsque la source est le revenu équivalent par personne (Eurostat, OCDE), le revenu du ménage est ce chiffre x 1,5, l'échelle modifiée de l'OCDE pour un ménage de deux adultes. Les montants d'apport sont des hypothèses du modèle, pas des données. Lorsqu'une source ne donne qu'un prix au m² (FI, PT, NO, FR), le prix du logement est ce prix au m² x une surface de référence de 80 m², une hypothèse déclarée, identique pour tous les pays. Les m² qu'un ménage médian peut acheter avec un an de revenu n'exigent pas cette hypothèse lorsque la source est au m². Les pays sans niveau de prix, revenu ou taux hypothécaire sourcé ne sont pas publiés.",
  perM2Line: (a, cur, p, area) => `Prix au m² (${a} ${cur}, ${p}) x ${area} m² (hypothèse de référence) = prix du logement.`,
  buys: (m2, b) => `Un an de revenu médian du ménage permet d'acheter ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} prolongé jusqu'à ${t}`,
  pending: "Pas encore publiés (données sourcées manquantes)",
  basis: {
    [K.occ]: "prix moyen des logements existants occupés par leur propriétaire", [K.one]: "prix moyen des maisons individuelles", [K.single]: "prix moyen des maisons individuelles",
    [K.old]: "prix moyen au m² des logements anciens en sociétés de logement", [K.all]: "prix moyen, tous logements", [K.stock]: "prix moyen des logements résidentiels (parc)",
    [K.fronts]: "prix médian des maisons à 2 ou 3 façades", [K.market]: "prix médian des achats de ménages au prix du marché", [K.fam]: "prix médian au m² des ventes de logements familiaux à des ménages",
    [K.newh]: "prix de vente médian des maisons neuves vendues", [K.dvf]: "moyenne pondérée par les ventes des prix médians départementaux au m² (DVF, Etalab ; appartements et maisons, 2021-2025)",
    [K.det]: "moyenne pondérée par les ventes du prix au m² des maisons isolées, en bande et des immeubles collectifs", [K.ref]: "prix du logement / 80 m2 de surface de référence", [K.src]: "prix au m2 sourcé",
  },
};

const pt: DataCopy = {
  bands: ["Confortável", "Gerível", "Apertado", "Acima do limite"],
  heading: (n) => `Dados, país a país (${n} países)`,
  prose: "O nível de preços está ancorado num instituto nacional de estatística no seu período mais recente. É depois atualizado até ao período mais recente do índice de preços da habitação da OCDE: nível atual = nível de ancoragem x índice atual / índice no período de ancoragem. Quando a ancoragem é tão recente como o índice, é usada sem alterações. O rendimento é a última mediana publicada. Quando a fonte é o rendimento equivalente por pessoa (Eurostat, OCDE), o rendimento do agregado é esse valor x 1,5, a escala modificada da OCDE para um agregado de dois adultos. Os valores de entrada são pressupostos do modelo, não dados. Quando uma fonte só indica um preço por m² (FI, PT, NO, FR), o preço da habitação é esse preço por m² x uma área de referência de 80 m², um pressuposto declarado e igual para todos os países. Os m² que um agregado mediano consegue comprar com um ano de rendimento não precisam desse pressuposto quando a fonte é por m². Os países sem nível de preços, rendimento ou taxa de crédito com fonte não são publicados.",
  perM2Line: (a, cur, p, area) => `Preço por m² (${a} ${cur}, ${p}) x ${area} m² (pressuposto de referência) = preço da habitação.`,
  buys: (m2, b) => `Um ano de rendimento mediano do agregado compra ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} atualizado para ${t}`,
  pending: "Ainda não publicados (faltam dados com fonte)",
  basis: {
    [K.occ]: "preço médio de habitações existentes ocupadas pelos proprietários", [K.one]: "preço médio de moradias unifamiliares", [K.single]: "preço médio de moradias unifamiliares",
    [K.old]: "preço médio por m² de habitações antigas em sociedades de habitação", [K.all]: "preço médio, todas as habitações", [K.stock]: "preço médio de habitações residenciais (parque)",
    [K.fronts]: "preço mediano de casas com 2 ou 3 frentes", [K.market]: "preço mediano de compras de mercado por agregados", [K.fam]: "preço mediano por m² de vendas de habitação familiar a agregados",
    [K.newh]: "preço mediano de venda de casas novas vendidas", [K.dvf]: "média ponderada pelas vendas dos preços medianos departamentais por m² (DVF, Etalab; apartamentos e moradias, 2021-2025)",
    [K.det]: "média ponderada pelas vendas do preço por m² em moradias isoladas, em banda e multifamiliares", [K.ref]: "preço da habitação / 80 m2 de área de referência", [K.src]: "preço por m2 com fonte",
  },
};

const it: DataCopy = {
  bands: ["Comodo", "Sostenibile", "Al limite", "Oltre il limite"],
  heading: (n) => `Dati, paese per paese (${n} paesi)`,
  prose: "Il livello dei prezzi è ancorato a un istituto nazionale di statistica al suo periodo più recente. Viene poi aggiornato fino al periodo più recente dell'indice OCSE dei prezzi delle abitazioni: livello attuale = livello di ancoraggio x indice attuale / indice nel periodo di ancoraggio. Quando l'ancoraggio è recente quanto l'indice, viene usato senza modifiche. Il reddito è l'ultima mediana pubblicata. Quando la fonte è il reddito equivalente per persona (Eurostat, OCSE), il reddito familiare è quel valore x 1,5, la scala modificata OCSE per una famiglia di due adulti. Gli importi dell'anticipo sono ipotesi del modello, non dati. Quando una fonte indica solo un prezzo al m² (FI, PT, NO, FR), il prezzo dell'abitazione è quel prezzo al m² x una superficie di riferimento di 80 m², un'ipotesi dichiarata e uguale per tutti i paesi. I m² che una famiglia mediana può comprare con un anno di reddito non richiedono questa ipotesi quando la fonte è al m². I paesi senza livello dei prezzi, reddito o tasso sui mutui documentato non vengono pubblicati.",
  perM2Line: (a, cur, p, area) => `Prezzo al m² (${a} ${cur}, ${p}) x ${area} m² (ipotesi di riferimento) = prezzo dell'abitazione.`,
  buys: (m2, b) => `Un anno di reddito familiare mediano permette di comprare ${m2} m² (${b}).`,
  rolledTo: (f, t) => `${f} aggiornato a ${t}`,
  pending: "Non ancora pubblicati (mancano dati documentati)",
  basis: {
    [K.occ]: "prezzo medio delle abitazioni esistenti occupate dai proprietari", [K.one]: "prezzo medio delle case unifamiliari", [K.single]: "prezzo medio delle case unifamiliari",
    [K.old]: "prezzo medio al m² delle abitazioni datate nelle società edilizie", [K.all]: "prezzo medio, tutte le abitazioni", [K.stock]: "prezzo medio delle abitazioni residenziali (patrimonio)",
    [K.fronts]: "prezzo mediano delle case con 2 o 3 fronti", [K.market]: "prezzo mediano degli acquisti di mercato delle famiglie", [K.fam]: "prezzo mediano al m² delle vendite di abitazioni familiari a famiglie",
    [K.newh]: "prezzo di vendita mediano delle case nuove vendute", [K.dvf]: "media ponderata per le vendite dei prezzi mediani dipartimentali al m² (DVF, Etalab; appartamenti e case, 2021-2025)",
    [K.det]: "media ponderata per le vendite del prezzo al m² di case indipendenti, a schiera e plurifamiliari", [K.ref]: "prezzo dell'abitazione / 80 m2 di superficie di riferimento", [K.src]: "prezzo al m2 documentato",
  },
};

const zhCn: DataCopy = {
  bands: ["宽松", "可承受", "吃紧", "超出上限"],
  heading: (n) => `各国数据（${n} 个国家）`,
  prose: "价格水平以各国统计机构最新一期的数据为锚点，再按经合组织（OECD）房价指数的最新一期向前推算：当前水平 = 锚点水平 x 当前指数 / 锚点期指数。若锚点与指数一样新，则直接使用。收入取最新公布的中位数。若来源是人均等值化收入（Eurostat、OECD），则家庭收入为该数值 x 1.5，即 OECD 针对两位成年人家庭的修正量表。首付比例是模型假设，不是数据。若来源只给出每平方米价格（FI、PT、NO、FR），则住房价格为该每平方米价格 x 80 平方米的参考面积，这是公开说明的假设，对所有国家都相同。当来源本身按平方米给出时，中位数家庭一年收入能买到的平方米数无需这一假设。缺少有来源的价格水平、收入或抵押贷款利率的国家不予发布。",
  perM2Line: (a, cur, p, area) => `每平方米价格（${a} ${cur}，${p}）x ${area} 平方米（参考假设）= 住房价格。`,
  buys: (m2, b) => `一年的家庭收入中位数可购买 ${m2} 平方米（${b}）。`,
  rolledTo: (f, t) => `${f} 推算至 ${t}`,
  pending: "尚未发布（缺少有来源的数据）",
  basis: {
    [K.occ]: "自住存量住房平均价格", [K.one]: "独户住宅平均价格", [K.single]: "独户住宅平均价格",
    [K.old]: "住房公司旧住宅每平方米平均价格", [K.all]: "平均价格，全部住宅", [K.stock]: "住宅平均价格（存量）",
    [K.fronts]: "2 面或 3 面临街住宅的中位数价格", [K.market]: "家庭市场化购房的中位数价格", [K.fam]: "向家庭出售的家庭住房每平方米中位数价格",
    [K.newh]: "已售新房销售价格中位数", [K.dvf]: "各省中位数每平方米价格的销售加权平均（DVF，Etalab；公寓与住宅，2021-2025）",
    [K.det]: "独立式、联排和多户住宅每平方米价格的销售加权平均", [K.ref]: "住房价格 / 80 平方米参考面积", [K.src]: "有来源的每平方米价格",
  },
};

const ja: DataCopy = {
  bands: ["余裕", "無理のない範囲", "厳しい", "上限超過"],
  heading: (n) => `国別データ（${n}か国）`,
  prose: "価格水準は、各国の統計機関の最新期を基準点とします。そのうえで、OECD住宅価格指数の最新期まで推計します。現在の水準 = 基準水準 x 現在の指数 / 基準期の指数。基準点が指数と同じ時点であれば、そのまま使います。所得は公表されている最新の中央値です。出典が1人当たりの等価所得（Eurostat、OECD）の場合、世帯所得はその値 x 1.5（大人2人世帯に対するOECD修正尺度）としています。頭金の額はモデル上の仮定であり、データではありません。出典が1平方メートル当たりの価格しか示さない場合（FI、PT、NO、FR）、住宅価格はその価格 x 基準床面積80平方メートルとし、これはすべての国に共通の開示された仮定です。中央値世帯が1年分の所得で買える面積は、出典が平方メートル単位であればこの仮定を必要としません。出典のある価格水準、所得、住宅ローン金利のいずれかが欠ける国は公表していません。",
  perM2Line: (a, cur, p, area) => `1平方メートル当たり価格（${a} ${cur}、${p}）x ${area}平方メートル（基準の仮定）= 住宅価格。`,
  buys: (m2, b) => `世帯所得の中央値1年分で ${m2} 平方メートルを購入できます（${b}）。`,
  rolledTo: (f, t) => `${f} から ${t} まで推計`,
  pending: "未公表（出典のあるデータが不足）",
  basis: {
    [K.occ]: "持ち家の既存住宅の平均価格", [K.one]: "一戸建て住宅の平均価格", [K.single]: "一戸建て住宅の平均価格",
    [K.old]: "住宅会社の中古住宅の1平方メートル当たり平均価格", [K.all]: "平均価格（全住宅）", [K.stock]: "住宅の平均価格（ストック）",
    [K.fronts]: "2面または3面接道の住宅の中央値価格", [K.market]: "世帯による市場取引購入の中央値価格", [K.fam]: "世帯向け家族用住宅売買の1平方メートル当たり中央値価格",
    [K.newh]: "販売された新築住宅の販売価格中央値", [K.dvf]: "県別中央値の1平方メートル当たり価格の販売量加重平均（DVF、Etalab、集合住宅と戸建て、2021-2025年）",
    [K.det]: "戸建て、連棟、集合住宅の1平方メートル当たり価格の販売量加重平均", [K.ref]: "住宅価格 / 基準面積80平方メートル", [K.src]: "出典のある1平方メートル当たり価格",
  },
};

export const DATA_COPY: Readonly<Record<LocaleCode, DataCopy>> = { en, es, de, fr, pt, it, ja, "zh-cn": zhCn };

/** Translate a generated basis string; unknown strings stay as generated (English). */
export function basisLabel(locale: LocaleCode, value: string): string {
  return DATA_COPY[locale].basis[value] ?? value;
}
