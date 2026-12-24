import { renderOgImage, ogSize } from "@/lib/og";
import { services } from "@/content/services";

export const alt = "Cimbra Studio";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => services.map((s) => ({ servicio: s.slug }));

export default async function Image({ params }: { params: Promise<{ servicio: string }> }) {
  const { servicio } = await params;
  return renderOgImage(services.find((s) => s.slug === servicio)?.name ?? "Cimbra Studio", "Argentina y Latinoamérica");
}
