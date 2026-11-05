/**
 * Punto de entrada del contenido multilenguaje (solo para Server Components).
 * Español en "/" (idioma por defecto) e inglés en "/en".
 */
import { es } from "./es";
import { en } from "./en";
import type { Dictionary, Locale } from "./types";

export { locales, defaultLocale, routes, translatePath, alternatesFor } from "./routes";
export type { RouteKey } from "./routes";
export type { Dictionary, Locale };

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
