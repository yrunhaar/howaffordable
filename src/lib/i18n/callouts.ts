import type { LocaleCode } from "@family/i18n/locales";

/** Localized data-callout sentences. `{a}`/`{b}` are years of income in `{y1}`/`{y2}`; figures come from the generated series. */
export interface CalloutCopy {
  /** Netherlands: prices rose relative to income. */
  readonly rose: string;
  /** Finland: the other way. */
  readonly fell: string;
}

export const CALLOUTS: Readonly<Record<LocaleCode, CalloutCopy>> = {
  en: { rose: "{country}: a typical home cost {a} years of income in {y1} and {b} in {y2}.", fell: "{country} went the other way: {a} years of income in {y1}, {b} in {y2}." },
  de: { rose: "{country}: Ein typisches Haus kostete {y1} {a} Jahreseinkommen und {y2} {b}.", fell: "{country} ging den umgekehrten Weg: {a} Jahreseinkommen {y1}, {b} {y2}." },
  es: { rose: "{country}: una vivienda típica costaba {a} años de ingresos en {y1} y {b} en {y2}.", fell: "{country} fue en sentido contrario: {a} años de ingresos en {y1}, {b} en {y2}." },
  fr: { rose: "{country} : un logement typique coûtait {a} années de revenu en {y1} et {b} en {y2}.", fell: "{country} a pris la direction inverse : {a} années de revenu en {y1}, {b} en {y2}." },
  it: { rose: "{country}: una casa tipica costava {a} anni di reddito nel {y1} e {b} nel {y2}.", fell: "{country} è andata nella direzione opposta: {a} anni di reddito nel {y1}, {b} nel {y2}." },
  pt: { rose: "{country}: uma casa típica custava {a} anos de rendimento em {y1} e {b} em {y2}.", fell: "{country} foi no sentido contrário: {a} anos de rendimento em {y1}, {b} em {y2}." },
  ja: { rose: "{country}:標準的な住宅は、{y1}年には年収の{a}年分、{y2}年には{b}年分でした。", fell: "{country}は逆の道をたどりました。年収の{a}年分({y1}年)から{b}年分({y2}年)へ。" },
  "zh-cn": { rose: "{country}:典型住房在 {y1} 年相当于 {a} 年的收入,在 {y2} 年为 {b} 年。", fell: "{country}走了相反的路:{y1} 年为 {a} 年的收入,{y2} 年为 {b} 年。" },
};
