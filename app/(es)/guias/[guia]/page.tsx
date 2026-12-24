import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Contact } from "@/components/Contact";
import { GuideList } from "@/components/GuideList";
import { ArticleSchema } from "@/components/JsonLd";
import { site } from "@/content/config";
import { es } from "@/content/es";
import { guides } from "@/content/guides";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ guia: g.slug }));
type Props = { params: Promise<{ guia: string }> };
const find = async (p: Props["params"]) => { const { guia } = await p; return guides.find((g) => g.slug === guia); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await find(params);
  if (!g) return {};
  const url = `/guias/${g.slug}`;
  return { title: { absolute: g.title }, description: g.description, alternates: { canonical: url }, openGraph: { type: "article", locale: "es_AR", siteName: site.name, url, title: g.title, description: g.description, publishedTime: g.date } };
}

export default async function Page({ params }: Props) {
  const g = await find(params);
  if (!g) notFound();
  const date = new Date(`${g.date}T12:00:00Z`).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <ArticleSchema g={g} />
      <main id="main" tabIndex={-1}>
        <article className="wrap !max-w-[52rem] pb-20 pt-10 md:pb-28 md:pt-16">
          <nav aria-label="Ruta" className="text-sm text-malva"><a href="/guias" className="py-1 hover:text-magenta">Guías</a> <span aria-hidden="true">/</span> {g.topic}</nav>
          <h1 className="mt-5 text-[clamp(2.2rem,1.4rem+3.2vw,3.9rem)] leading-[1.04] tracking-[-0.038em]">{g.title}</h1>
          <p className="mt-4 text-malva">Por {site.name}, <time dateTime={g.date}>{date}</time></p>
          <p className="mt-8 text-xl leading-relaxed">{g.intro}</p>
          {g.sections.map((s) => (
            <section key={s.title} className="mt-12">
              <h2 className="text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] leading-tight tracking-[-0.03em]">{s.title}</h2>
              {s.body.map((b) => <p key={b} className="mt-4 text-lg leading-relaxed text-malva">{b}</p>)}
              {s.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-malva marker:text-magenta">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          <a href={`/${g.service.slug}`} className="btn btn-lleno mt-14">{g.service.label} <ArrowRight size={18} aria-hidden="true" /></a>
        </article>
        <section className="seccion bg-rosa" aria-labelledby="mas-t">
          <div className="wrap"><h2 id="mas-t" className="mb-10 text-titulo">Más guías</h2><GuideList except={g.slug} /></div>
        </section>
        <Contact t={es.contact} />
      </main>
    </>
  );
}
