import type { MetadataRoute } from "next";
import { site } from "@/content/config";

export const dynamic = "force-static";

/** Abierto a todos los buscadores, incluidos los de IA (OAI-SearchBot, PerplexityBot, Google, Bing…) */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
