import type { MetadataRoute } from "next";
import { site } from "@/content/config";
import { guides } from "@/content/guides";
import { routes } from "@/content/routes";
import { services } from "@/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${site.url}${p}`;
  const pages = Object.values(routes).flatMap((r) =>
    (["es", "en"] as const).map((l) => ({ url: abs(r[l]), alternates: { languages: { "es-AR": abs(r.es), en: abs(r.en) } } })),
  );
  return [...pages, { url: abs("/trabajos") }, { url: abs("/guias") }, ...guides.map((g) => ({ url: abs(`/guias/${g.slug}`), lastModified: g.date })), ...services.map((s) => ({ url: abs(`/${s.slug}`) }))];
}
