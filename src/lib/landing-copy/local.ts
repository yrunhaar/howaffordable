import type { LocaleCode } from "@family/i18n/locales";
import type { LandingCopySet } from "./types";
import { DE_COPY, ES_COPY, FR_COPY, IT_COPY } from "./local-a";
import { JA_COPY, PT_COPY, ZH_COPY } from "./local-b";

/** Landing copy for the seven non-English locales (English lives in en-a.ts / en-b.ts). */
export const LOCAL_COPY: Readonly<Record<Exclude<LocaleCode, "en">, LandingCopySet>> = {
  de: DE_COPY, es: ES_COPY, fr: FR_COPY, it: IT_COPY, pt: PT_COPY, ja: JA_COPY, "zh-cn": ZH_COPY,
};
