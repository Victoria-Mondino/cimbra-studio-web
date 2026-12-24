import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/ServicePage";
import { site } from "@/content/config";
import { services } from "@/content/services";

/** Una página estática por servicio: /tiendas-online, /landing-pages, etc. */
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ servicio: s.slug }));

type Props = { params: Promise<{ servicio: string }> };
const find = async (params: Props["params"]) => {
  const { servicio } = await params;
  return services.find((s) => s.slug === servicio);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  if (!s) return {};
  const url = `/${s.slug}`;
  return {
    title: s.seo.title,
    description: s.seo.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "es_AR", siteName: site.name, url, title: s.seo.title, description: s.seo.description },
    twitter: { card: "summary_large_image", title: s.seo.title, description: s.seo.description },
  };
}

export default async function Page({ params }: Props) {
  const s = await find(params);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
