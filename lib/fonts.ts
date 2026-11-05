import localFont from "next/font/local";

/**
 * Onest (variable, pesos 300 a 600) incluida en el proyecto con next/font/local:
 * el build no depende de Google Fonts y la fuente se sirve desde el mismo dominio,
 * con fallback ajustado para evitar CLS. Licencia: SIL Open Font License.
 */
export const onest = localFont({
  src: "../app/fonts/onest-latin-var.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-onest",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});
