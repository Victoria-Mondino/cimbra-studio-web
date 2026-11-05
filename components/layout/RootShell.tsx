import type { ReactNode } from "react";
import Script from "next/script";
import "@/app/globals.css";
import { getDictionary, type Locale } from "@/content";
import { onest } from "@/lib/fonts";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Loader } from "./Loader";
import { Cursor } from "./Cursor";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * Estructura común de las páginas (html, body, header, footer, scripts).
 * La usan los dos layouts raíz: /app/(es)/layout.tsx y /app/(en)/layout.tsx.
 */

/** Script inline mínimo (antes de pintar): marca que hay JS. El CSS usa html.js para mostrar el loader. */
const noFlashScript = `document.documentElement.classList.add('js')`;

/** Google Analytics 4. Carga después de que la página es interactiva para no afectar la velocidad. */
const GA_ID = "G-NL6T8J17FX";

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);

  return (
    <html lang={t.lang} className={onest.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        {/* Skip link: primer elemento enfocable de la página */}
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-magenta px-5 py-3 text-sm font-medium text-blanco-roto transition-transform focus-visible:translate-y-0"
        >
          {t.ui.skipLink}
        </a>
        <SmoothScrollProvider>
          <Loader />
          <Cursor />
          <Header
            nav={t.nav}
            headerCta={t.headerCta}
            homePath={t.homePath}
            ui={{
              mainNav: t.ui.mainNav,
              mobileNav: t.ui.mobileNav,
              openMenu: t.ui.openMenu,
              closeMenu: t.ui.closeMenu,
              goHome: t.ui.goHome,
            }}
          />
          {children}
          <Footer t={t} />
          <LanguageSwitcher locale={locale} label={t.ui.languageLabel} />
        </SmoothScrollProvider>

        {/* Google tag (gtag.js) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
