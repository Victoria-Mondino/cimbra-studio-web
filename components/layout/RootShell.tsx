import type { ReactNode } from "react";
import Script from "next/script";
import "@/app/globals.css";
import { getDictionary, type Locale } from "@/content";
import { whatsappUrl } from "@/content/config";
import { onest } from "@/lib/fonts";
import { WhatsappIcon } from "@/components/ui/icons";
import { ScrollFx } from "@/components/ui/ScrollFx";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { LanguageSwitcher } from "./LanguageSwitcher";

const GA_ID = "G-NL6T8J17FX";

/** Estructura común de los dos idiomas. */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDictionary(locale);
  return (
    <html lang={t.lang} className={onest.variable}>
      <body>
        <a href="#main" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-tinta px-5 py-3 font-semibold text-white focus:translate-y-0">{t.ui.skip}</a>
        <Header locale={locale} nav={t.nav} cta={t.cta} waText={t.waText} home={t.home} ui={t.ui} />
        {children}
        <Footer t={t} />
        <ScrollFx />
        <LanguageSwitcher locale={locale} label={t.ui.language} />
        <a href={whatsappUrl(t.waText)} target="_blank" rel="noopener noreferrer" aria-label={`${t.ui.whatsapp} ${t.ui.newTab}`}
          className="fixed bottom-4 right-4 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#0b7a4b] text-white shadow-[0_6px_24px_rgba(30,15,26,0.25)] transition-colors hover:bg-[#075f3a] md:bottom-6 md:right-6">
          <WhatsappIcon size={27} />
        </a>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        {/* Mide visitas y contactos: cada toque a WhatsApp o envío del formulario cuenta como "generate_lead" */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href*="wa.me"],a[href^="tel:"],a[href^="mailto:"]');
  if (a) gtag('event', 'generate_lead', { method: a.protocol === 'tel:' ? 'telefono' : a.protocol === 'mailto:' ? 'email' : 'whatsapp', page: location.pathname });
});
document.addEventListener('submit', function(){ gtag('event', 'generate_lead', { method: 'formulario', page: location.pathname }); });`}
        </Script>
      </body>
    </html>
  );
}
