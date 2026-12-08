/** Guides hub copy per locale (kept free of component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";

export interface GuidesHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const GUIDES_HUB: Readonly<Record<LocaleCode, GuidesHubCopy>> = {
  en: { title: "Guides", description: "Plain-language guides to home prices, incomes, mortgage rates and affordability, with numbered sources.", intro: "Plain-language explainers on how housing affordability is measured. Every claim cites a numbered source." },
  es: { title: "Guías", description: "Guías en lenguaje claro sobre precios de la vivienda, ingresos, tipos hipotecarios y asequibilidad, con fuentes numeradas.", intro: "Explicaciones sencillas sobre cómo se mide la asequibilidad de la vivienda. Cada afirmación cita una fuente numerada." },
  de: { title: "Ratgeber", description: "Verständliche Ratgeber zu Immobilienpreisen, Einkommen, Hypothekenzinsen und Erschwinglichkeit, mit nummerierten Quellen.", intro: "Verständliche Erklärungen dazu, wie die Erschwinglichkeit von Wohnraum gemessen wird. Jede Aussage nennt eine nummerierte Quelle." },
  fr: { title: "Guides", description: "Des guides en langage clair sur les prix immobiliers, les revenus, les taux hypothécaires et l'accessibilité, avec sources numérotées.", intro: "Des explications simples sur la mesure de l'accessibilité du logement. Chaque affirmation cite une source numérotée." },
  "zh-cn": { title: "指南", description: "用通俗语言讲解房价、收入、抵押贷款利率与住房可负担性，并附编号来源。", intro: "用通俗语言讲解住房可负担性是如何衡量的。每一项论断都标注了编号来源。" },
  ja: { title: "ガイド", description: "住宅価格、所得、住宅ローン金利、住宅の買いやすさを、番号付きの出典とともにやさしく解説します。", intro: "住宅の買いやすさがどのように測定されるかをやさしく解説します。主張にはすべて番号付きの出典を示しています。" },
  pt: { title: "Guias", description: "Guias em linguagem simples sobre preços da habitação, rendimentos, taxas de crédito à habitação e acessibilidade, com fontes numeradas.", intro: "Explicações simples sobre como se mede a acessibilidade da habitação. Cada afirmação cita uma fonte numerada." },
  it: { title: "Guide", description: "Guide in linguaggio semplice su prezzi delle case, redditi, tassi sui mutui e accessibilità, con fonti numerate.", intro: "Spiegazioni semplici su come si misura l'accessibilità dell'abitazione. Ogni affermazione cita una fonte numerata." },
};

/** English copy, kept for build scripts that predate localisation. */
export const guidesHub = GUIDES_HUB.en;
