import type { Metadata } from "next";
import "./globals.css";
import { onest } from "@/lib/fonts";
import { site } from "@/content/config";
import { es } from "@/content/es";
import { en } from "@/content/en";
import { LogoMark } from "@/components/layout/Logo";

/**
 * 404 global (para URLs que no existen en ningún idioma).
 * Como el sitio tiene dos layouts raíz, este archivo arma su propio <html>.
 * Muestra el mensaje en español y en inglés.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${es.notFound.title} · ${en.notFound.title} | Cimbra Studio`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es-AR" className={onest.variable}>
      <body>
        <main className="bg-ciruela-gradient grain grid min-h-svh place-items-center">
          <div className="container-x relative z-[2] flex flex-col items-start gap-8 py-24">
            <a href="/" className="flex items-center gap-2.5 text-blanco-roto" aria-label="Cimbra Studio">
              <LogoMark />
              <span className="text-lg font-medium">
                Cimbra <span className="font-light text-malva">Studio</span>
              </span>
            </a>
            <p className="eyebrow text-malva">{es.notFound.eyebrow}</p>
            <h1 className="text-h2 font-medium">
              {es.notFound.heading.map((s, i) => (
                <span key={i} className={s.accent ? "text-magenta-claro" : undefined}>
                  {s.text}{" "}
                </span>
              ))}
            </h1>
            <p className="max-w-md text-malva">{es.notFound.text}</p>
            <p lang="en" className="max-w-md text-malva">
              {en.notFound.title}. {en.notFound.text}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={es.homePath}
                className="rounded-full bg-magenta px-6 py-3 text-sm font-medium text-blanco-roto transition-colors hover:bg-[#b8145d]"
              >
                {es.notFound.cta}
              </a>
              <a
                href={en.homePath}
                lang="en"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-blanco-roto transition-colors hover:border-white/50"
              >
                {en.notFound.cta}
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
