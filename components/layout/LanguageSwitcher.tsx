"use client";

import { usePathname } from "next/navigation";
import { locales, translatePath } from "@/content/routes";
import type { Locale } from "@/content/types";

const names: Record<Locale, string> = { es: "Español", en: "English" };

/** Selector de idioma fijo abajo a la izquierda. Son links reales: funcionan sin JavaScript. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label={label} className="fixed bottom-4 left-4 z-30 md:bottom-6 md:left-6">
      <ul className="flex rounded-full border border-linea bg-white p-1 shadow-[0_6px_24px_rgba(30,15,26,0.14)]">
        {locales.map((l) => (
          <li key={l}>
            <a href={translatePath(pathname, l)} hrefLang={l === "es" ? "es-AR" : "en"} lang={l} aria-label={`${l.toUpperCase()}, ${names[l]}`} aria-current={l === locale ? "true" : undefined}
              className={`grid h-10 min-w-11 place-items-center rounded-full px-3 text-sm font-semibold ${l === locale ? "bg-tinta text-white" : "hover:text-magenta"}`}>
              {l.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
