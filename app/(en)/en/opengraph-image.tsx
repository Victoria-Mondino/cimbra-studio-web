import { renderOgImage, ogSize } from "@/lib/og";

/** Imagen para redes de la versión en inglés (/en) */
export const alt = "Cimbra Studio: WordPress web development and SEO";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage(
    [{ text: "We build" }, { text: "WordPress", accent: true }, { text: "sites that" }, { text: "Google", accent: true }, { text: "finds." }],
    "WordPress development · Technical SEO · Local SEO · WooCommerce",
  );
}
