import { es } from "./es";
import { en } from "./en";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale };
const dictionaries: Record<Locale, Dictionary> = { es, en };
export const getDictionary = (locale: Locale) => dictionaries[locale];
