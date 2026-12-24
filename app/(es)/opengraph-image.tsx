import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Cimbra Studio: tiendas online y páginas web";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage("Tiendas online y páginas web que venden", "Argentina y Latinoamérica");
}
