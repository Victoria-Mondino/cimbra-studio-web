import type { Metadata, Viewport } from "next";
import { site } from "@/content/config";
import { alternatesFor, type Dictionary, type RouteKey } from "@/content";

/** Metadata base de cada idioma (la usan los layouts de /app/(es) y /app/(en)) */
export function buildRootMetadata(t: Dictionary): Metadata {
  const alternates = alternatesFor("home", t.locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.seo.title, template: `%s | ${site.name}` },
    description: t.seo.description,
    keywords: [...t.seo.keywords],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    // canonical + hreflang (es-AR, en, x-default)
    alternates,
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      alternateLocale: t.locale === "es" ? ["en_US"] : ["es_AR"],
      url: alternates.canonical,
      siteName: site.name,
      title: t.seo.title,
      description: t.seo.description,
      // La imagen la generan (es)/opengraph-image.tsx (español) y en/opengraph-image.tsx (inglés)
    },
    twitter: { card: "summary_large_image", title: t.seo.title, description: t.seo.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
    // Verificación de propiedad en Google Search Console
    verification: { google: "xg04m864d8PZVsPfPKM1tnLjmYbFhIK6HfRVikyObbM" },
    category: "technology",
    // Íconos: app/icon.svg y app/apple-icon.tsx se detectan solos (convención de archivos de Next)
  };
}

/** Metadata de una página interna (legales) con su canonical y hreflang */
export function buildPageMetadata(t: Dictionary, key: RouteKey, title: string, description: string): Metadata {
  const alternates = alternatesFor(key, t.locale);
  return {
    title,
    description,
    alternates,
    openGraph: { locale: t.ogLocale, url: alternates.canonical, title, description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};
