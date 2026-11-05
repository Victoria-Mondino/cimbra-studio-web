import { renderOgImage, ogSize } from "@/lib/og";

/** Imagen para redes de la versión en español (/). La de inglés está en app/(en)/en/opengraph-image.tsx */
export const alt = "Cimbra Studio: desarrollo web en WordPress y SEO";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage(
    [{ text: "Construimos sitios" }, { text: "WordPress", accent: true }, { text: "que" }, { text: "Google", accent: true }, { text: "encuentra." }],
    "Desarrollo web WordPress · SEO técnico · SEO local · WooCommerce",
  );
}
