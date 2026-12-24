import { renderOgImage, ogSize } from "@/lib/og";

export const alt = "Cimbra Studio: online stores and websites";
export const size = ogSize;
export const contentType = "image/png";
export default function Image() {
  return renderOgImage("Online stores and websites designed to sell", "Argentina and Latin America");
}
