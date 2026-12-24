import type { Metadata } from "next";
import "./globals.css";
import { onest } from "@/lib/fonts";
import { site } from "@/content/config";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: `Página no encontrada | ${site.name}`, robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="es-AR" className={onest.variable}>
      <body>
        <main className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
          <a href="/" aria-label={site.name}><Logo /></a>
          <h1 className="text-titulo">Esta página no existe</h1>
          <p className="text-lg text-malva">El link puede estar mal escrito o la página cambió de lugar.</p>
          <p lang="en" className="text-malva">This page doesn&apos;t exist. The link may be broken.</p>
          <div className="flex flex-wrap gap-3">
            <a href="/" className="btn btn-lleno">Ir al inicio</a>
            <a href="/en" lang="en" className="btn btn-linea">Go to homepage</a>
          </div>
        </main>
      </body>
    </html>
  );
}
