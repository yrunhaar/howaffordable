import type { LocaleCode } from "@family/i18n/locales";
import type { LandingCopySet } from "./types";
import { DE_COPY } from "./local-de";
import { ES_COPY } from "./local-es";
import { FR_COPY } from "./local-fr";
import { IT_COPY } from "./local-it";
import { PT_COPY } from "./local-pt";
import { JA_COPY } from "./local-ja";
import { ZH_COPY } from "./local-zh";

/** Landing copy for the seven non-English locales (English lives in en-a.ts / en-b.ts). */
export const LOCAL_COPY: Readonly<Record<Exclude<LocaleCode, "en">, LandingCopySet>> = {
  de: DE_COPY, es: ES_COPY, fr: FR_COPY, it: IT_COPY, pt: PT_COPY, ja: JA_COPY, "zh-cn": ZH_COPY,
};
