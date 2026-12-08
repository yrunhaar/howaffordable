import type { Fetcher } from "@family/data";
import { OTHER_FETCHERS } from "./index-income-rates";
import { LEVEL_FETCHERS } from "./levels";
import { PASS2_FETCHERS } from "./pass2";

export const FETCHERS: readonly Fetcher[] = [...LEVEL_FETCHERS, ...PASS2_FETCHERS, ...OTHER_FETCHERS];
