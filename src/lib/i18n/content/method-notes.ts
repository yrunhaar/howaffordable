/** Methodology notes appended to the generated sources table, per locale. Specific to howaffordable. */
import type { LocaleCode } from "@family/i18n/locales";

export interface MethodNote { readonly heading: string; readonly text: string }

export const METHOD_NOTES: Readonly<Record<LocaleCode, readonly MethodNote[]>> = {
  en: [
    { heading: "Price anchor and roll-forward", text: "Each price level comes from a national statistics office or land registry and is dated (the anchor). We carry it to the latest quarter with the OECD residential property price index: anchor × index now ÷ index at the anchor. The page shows both periods." },
    { heading: "Prices per square metre", text: "For Finland, Portugal, Norway and France the official source gives a price per square metre. We multiply it by a fixed reference floor area of 80 m² to get a dwelling price. The 80 m² is our assumption, not an official figure." },
    { heading: "Income and its year", text: "Income is the latest official median, in local currency, with its year shown. Where the source gives income per equivalised person we scale it to a two-adult household (factor 1.5). Australia's OECD income level is from 2020; we carry it to 2025 with the ABS Wage Price Index and mark it as uprated." },
  ],
  es: [
    { heading: "Ancla de precios y actualización", text: "Cada nivel de precios procede de una oficina estadística nacional o un registro de la propiedad y tiene fecha (el ancla). Lo llevamos al último trimestre con el índice de precios de la vivienda de la OCDE: ancla × índice actual ÷ índice en el ancla. La página muestra ambos periodos." },
    { heading: "Precios por metro cuadrado", text: "En Finlandia, Portugal, Noruega y Francia la fuente oficial da un precio por metro cuadrado. Lo multiplicamos por una superficie de referencia fija de 80 m² para obtener el precio de una vivienda. Los 80 m² son una hipótesis nuestra, no una cifra oficial." },
    { heading: "Ingresos y su año", text: "Los ingresos son la última mediana oficial, en moneda local, con su año. Cuando la fuente da ingresos por persona equivalente, los escalamos a un hogar de dos adultos (factor 1,5). El nivel de la OCDE para Australia es de 2020; lo llevamos a 2025 con el Índice de Precios de los Salarios de la ABS y lo marcamos como actualizado." },
  ],
  de: [
    { heading: "Preisanker und Fortschreibung", text: "Jedes Preisniveau stammt von einem nationalen Statistikamt oder Grundbuchamt und ist datiert (der Anker). Wir schreiben es mit dem OECD-Immobilienpreisindex bis zum letzten Quartal fort: Anker × aktueller Index ÷ Index zum Ankerzeitpunkt. Die Seite zeigt beide Zeiträume." },
    { heading: "Preise pro Quadratmeter", text: "Für Finnland, Portugal, Norwegen und Frankreich liefert die offizielle Quelle einen Preis pro Quadratmeter. Wir multiplizieren ihn mit einer festen Referenzfläche von 80 m², um einen Wohnungspreis zu erhalten. Die 80 m² sind unsere Annahme, keine offizielle Zahl." },
    { heading: "Einkommen und sein Jahr", text: "Das Einkommen ist der neueste offizielle Median in Landeswährung, mit Jahresangabe. Liefert die Quelle Einkommen je Äquivalenzperson, rechnen wir es auf einen Haushalt mit zwei Erwachsenen um (Faktor 1,5). Das OECD-Einkommen für Australien stammt von 2020; wir schreiben es mit dem Wage Price Index der ABS bis 2025 fort und kennzeichnen es als hochgerechnet." },
  ],
  fr: [
    { heading: "Ancrage des prix et actualisation", text: "Chaque niveau de prix provient d'un institut statistique national ou d'un registre foncier et est daté (l'ancrage). Nous le portons au dernier trimestre avec l'indice des prix des logements de l'OCDE : ancrage × indice actuel ÷ indice à la date d'ancrage. La page affiche les deux périodes." },
    { heading: "Prix au mètre carré", text: "Pour la Finlande, le Portugal, la Norvège et la France, la source officielle donne un prix au mètre carré. Nous le multiplions par une surface de référence fixe de 80 m² pour obtenir le prix d'un logement. Les 80 m² sont notre hypothèse, pas un chiffre officiel." },
    { heading: "Revenu et son année", text: "Le revenu est la dernière médiane officielle, en monnaie locale, avec son année. Quand la source donne un revenu par unité de consommation, nous le ramenons à un ménage de deux adultes (facteur 1,5). Le niveau OCDE pour l'Australie date de 2020 ; nous le portons à 2025 avec le Wage Price Index de l'ABS et l'indiquons comme réactualisé." },
  ],
  "zh-cn": [
    { heading: "价格锚点与推算", text: "每个价格水平均来自各国统计局或土地登记机构，并标注日期（锚点）。我们用经合组织住宅价格指数把它推算到最新季度：锚点价格 × 当前指数 ÷ 锚点时指数。页面会同时显示这两个时期。" },
    { heading: "每平方米价格", text: "芬兰、葡萄牙、挪威和法国的官方来源给出的是每平方米价格。我们乘以固定的参考面积80平方米，得到一套住房的价格。80平方米是我们的假设，不是官方数字。" },
    { heading: "收入及其年份", text: "收入为最新的官方中位数，以本币计，并标明年份。如果来源给出的是按当量人口计算的收入，我们按两名成年人的家庭折算（系数1.5）。澳大利亚的经合组织收入数据为2020年；我们用澳大利亚统计局的工资价格指数把它推算到2025年，并标注为已上调。" },
  ],
  ja: [
    { heading: "価格のアンカーと更新", text: "各国の価格水準は国の統計機関または不動産登記機関のもので、日付が付いています（アンカー）。OECDの住宅価格指数で最新四半期まで更新します（アンカー × 現在の指数 ÷ アンカー時点の指数）。ページには両方の時期を表示します。" },
    { heading: "平方メートル当たりの価格", text: "フィンランド、ポルトガル、ノルウェー、フランスでは、公的な出典が平方メートル当たりの価格を示しています。これに固定の基準床面積80平方メートルを掛けて住宅価格にしています。80平方メートルは当サイトの仮定であり、公式の数値ではありません。" },
    { heading: "所得とその年", text: "所得は公的な最新の中央値で、現地通貨、年付きです。出典が等価換算の一人当たり所得の場合は、大人2人の世帯に換算します（係数1.5）。オーストラリアのOECD所得は2020年のもので、ABSの賃金価格指数で2025年まで更新し、更新値と明記しています。" },
  ],
  pt: [
    { heading: "Âncora de preços e atualização", text: "Cada nível de preços vem de um instituto nacional de estatística ou de um registo predial e está datado (a âncora). Levamo-lo até ao último trimestre com o índice de preços da habitação da OCDE: âncora × índice atual ÷ índice na âncora. A página mostra ambos os períodos." },
    { heading: "Preços por metro quadrado", text: "Para a Finlândia, Portugal, Noruega e França, a fonte oficial dá um preço por metro quadrado. Multiplicamos por uma área de referência fixa de 80 m² para obter o preço de uma habitação. Os 80 m² são um pressuposto nosso, não um valor oficial." },
    { heading: "Rendimento e o seu ano", text: "O rendimento é a última mediana oficial, em moeda local, com o respetivo ano. Quando a fonte dá rendimento por adulto equivalente, ajustamo-lo a um agregado de dois adultos (fator 1,5). O rendimento da OCDE para a Austrália é de 2020; levamo-lo a 2025 com o Wage Price Index do ABS e assinalamo-lo como atualizado." },
  ],
  it: [
    { heading: "Ancora dei prezzi e aggiornamento", text: "Ogni livello di prezzo proviene da un istituto nazionale di statistica o da un catasto ed è datato (l'ancora). Lo portiamo all'ultimo trimestre con l'indice dei prezzi delle abitazioni dell'OCSE: ancora × indice attuale ÷ indice all'ancora. La pagina mostra entrambi i periodi." },
    { heading: "Prezzi al metro quadro", text: "Per Finlandia, Portogallo, Norvegia e Francia la fonte ufficiale dà un prezzo al metro quadro. Lo moltiplichiamo per una superficie di riferimento fissa di 80 m² per ottenere il prezzo di un'abitazione. Gli 80 m² sono una nostra ipotesi, non un dato ufficiale." },
    { heading: "Reddito e il suo anno", text: "Il reddito è l'ultima mediana ufficiale, in valuta locale, con il suo anno. Quando la fonte dà il reddito per persona equivalente, lo riportiamo a una famiglia di due adulti (fattore 1,5). Il livello OCSE per l'Australia è del 2020; lo portiamo al 2025 con il Wage Price Index dell'ABS e lo indichiamo come rivalutato." },
  ],
};
