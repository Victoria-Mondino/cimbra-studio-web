import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { site } from "@/content/site";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Cursor } from "@/components/layout/Cursor";

/**
 * Onest (variable, pesos 300 a 600) incluida en el proyecto con next/font/local:
 * el build no depende de Google Fonts y la fuente se sirve desde el mismo dominio,
 * con fallback ajustado para evitar CLS. Licencia: SIL Open Font License.
 */
const onest = localFont({
  src: "./fonts/onest-latin-var.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-onest",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    // La imagen la genera app/opengraph-image.tsx automáticamente
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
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

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/**
 * Script inline mínimo (antes de pintar): marca que hay JS.
 * El CSS usa html.js para mostrar el loader; sin JS todo queda visible.
 */
const noFlashScript = `document.documentElement.classList.add('js')`;

/** Google Analytics 4. Carga después de que la página es interactiva para no afectar la velocidad. */
const GA_ID = "G-NL6T8J17FX";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.lang} className={onest.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        {/* Skip link: primer elemento enfocable de la página */}
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-magenta px-5 py-3 text-sm font-medium text-blanco-roto transition-transform focus-visible:translate-y-0"
        >
          Saltar al contenido
        </a>
        <SmoothScrollProvider>
          <Loader />
          <Cursor />
          <Header />
          {children}
          <Footer />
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
