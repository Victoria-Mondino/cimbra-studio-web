import type { Metadata, Viewport } from "next";
import { site } from "@/content/config";
import { alternatesFor, type RouteKey } from "@/content/routes";
import type { Dictionary } from "@/content/types";

export function buildRootMetadata(t: Dictionary): Metadata {
  const alternates = alternatesFor("home", t.locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.seo.title, template: `%s | ${site.name}` },
    description: t.seo.description,
    applicationName: site.name,
    alternates,
    openGraph: { type: "website", locale: t.ogLocale, url: alternates.canonical, siteName: site.name, title: t.seo.title, description: t.seo.description },
    twitter: { card: "summary_large_image", title: t.seo.title, description: t.seo.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    formatDetection: { telephone: false, email: false, address: false },
    // Verificación de Google Search Console
    verification: { google: "xg04m864d8PZVsPfPKM1tnLjmYbFhIK6HfRVikyObbM" },
  };
}

export function buildPageMetadata(t: Dictionary, key: RouteKey, title: string, description: string): Metadata {
  const alternates = alternatesFor(key, t.locale);
  return { title, description, alternates, openGraph: { locale: t.ogLocale, url: alternates.canonical, title, description } };
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };
