import type { Fetcher } from "@family/data";
import { OTHER_FETCHERS } from "./index-income-rates";
import { LEVEL_FETCHERS } from "./levels";

export const FETCHERS: readonly Fetcher[] = [...LEVEL_FETCHERS, ...OTHER_FETCHERS];
