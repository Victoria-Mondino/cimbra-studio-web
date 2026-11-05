"use client";

import type { MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { locales, translatePath } from "@/content/routes";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  /** "Idioma" / "Language" */
  label: string;
};

const names: Record<Locale, { short: string; full: string }> = {
  es: { short: "ES", full: "Español" },
  en: { short: "EN", full: "English" },
};

/**
 * Selector de idioma fijo abajo a la izquierda.
 * - Son links reales (<a hreflang>): funcionan sin JS y Google los sigue.
 * - Lleva a la misma página en el otro idioma y conserva la sección (#contacto, etc.).
 */
export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";

  // Conserva la sección en la que estaba la persona al cambiar de idioma
  const keepHash = (e: MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (hash) e.currentTarget.href = `${e.currentTarget.getAttribute("href")}${hash}`;
  };

  return (
    <nav
      aria-label={label}
      className="fixed bottom-4 left-4 z-[60] md:bottom-6 md:left-6"
    >
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-negro/70 p-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150">
        <span
          aria-hidden="true"
          className="grid h-9 w-9 place-items-center rounded-full text-malva"
          title={label}
        >
          <Globe size={17} strokeWidth={1.7} />
        </span>
        <ul className="flex items-center gap-1">
          {locales.map((l) => {
            const active = l === locale;
            return (
              <li key={l}>
                <a
                  href={translatePath(pathname, l)}
                  hrefLang={l === "es" ? "es-AR" : "en"}
                  lang={l === "es" ? "es" : "en"}
                  onClick={active ? (e) => e.preventDefault() : keepHash}
                  aria-current={active ? "true" : undefined}
                  aria-label={names[l].full}
                  title={names[l].full}
                  className={cn(
                    "grid h-9 min-w-11 place-items-center rounded-full px-3 text-xs font-semibold tracking-[0.12em] transition-colors duration-300",
                    active
                      ? "bg-magenta text-blanco-roto"
                      : "text-blanco-roto/75 hover:bg-white/10 hover:text-blanco-roto",
                  )}
                >
                  {names[l].short}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
