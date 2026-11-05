/**
 * Rutas de cada página en los dos idiomas (español en "/", inglés en "/en").
 * Lo usan el selector de idioma, hreflang y el sitemap. No importa los textos,
 * así el selector no carga los diccionarios en el navegador.
 */
import type { Locale } from "./types";

export const locales: ReadonlyArray<Locale> = ["es", "en"];
export const defaultLocale: Locale = "es";

export const routes = {
  home: { es: "/", en: "/en" },
  privacy: { es: "/privacidad", en: "/en/privacy" },
  cookies: { es: "/cookies", en: "/en/cookies" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** Ruta equivalente en otro idioma (si no se reconoce, va a la home de ese idioma) */
export function translatePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  for (const route of Object.values(routes)) {
    if (route.es === clean || route.en === clean) return route[target];
  }
  return routes.home[target];
}

/** Bloque `alternates` de la Metadata API: canonical + hreflang de cada idioma */
export function alternatesFor(key: RouteKey, locale: Locale) {
  const r = routes[key];
  return {
    canonical: r[locale],
    languages: { "es-AR": r.es, en: r.en, "x-default": r.es },
  };
}
