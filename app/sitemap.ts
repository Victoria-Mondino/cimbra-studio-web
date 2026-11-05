import type { MetadataRoute } from "next";
import { site } from "@/content/config";
import { routes } from "@/content/routes";

export const dynamic = "force-static";

/** Sitemap con las dos versiones de cada página y sus alternativas de idioma (hreflang) */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (path: string) => `${site.url}${path === "/" ? "/" : path}`;
  const priority = { home: 1, privacy: 0.2, cookies: 0.2 } as const;

  return (Object.keys(routes) as Array<keyof typeof routes>).flatMap((key) => {
    const r = routes[key];
    const languages = { "es-AR": abs(r.es), en: abs(r.en) };
    return (["es", "en"] as const).map((locale) => ({
      url: abs(r[locale]),
      lastModified: now,
      changeFrequency: key === "home" ? ("monthly" as const) : ("yearly" as const),
      priority: priority[key],
      alternates: { languages },
    }));
  });
}
