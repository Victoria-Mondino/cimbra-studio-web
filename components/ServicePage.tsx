import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { es } from "@/content/es";
import { projects, shot, whatsappUrl } from "@/content/config";
import { menu } from "@/content/menu";
import type { ServicePage as Service } from "@/content/services";
import { Contact } from "./Contact";
import { ServiceSchema } from "./JsonLd";
import { Faqs } from "./ui/Faqs";
import { WhatsappIcon } from "./ui/icons";

/** Opción del formulario que queda marcada según la página */
function presetFor(slug: string) {
  if (slug.startsWith("tiendas")) return "Tienda online";
  if (slug === "landing-pages") return "Landing page";
  if (slug === "sistemas-de-turnos") return "Sistema de turnos";
  if (/^(seo|posicionamiento|aparecer)/.test(slug)) return "Aparecer en Google";
  if (/^(paginas|rediseno)/.test(slug)) return "Página web";
  return undefined;
}

/** Servicios relacionados: los del mismo grupo del menú */
function related(slug: string) {
  const group = menu.find((g) => g.columns.some((c) => c.items.some((i) => i.slug === slug)));
  return group ? group.columns.flatMap((c) => c.items).filter((i) => i.slug !== slug) : [];
}

export function ServicePage({ s }: { s: Service }) {
  const p = projects[s.project.id];
  return (
    <>
      <ServiceSchema s={s} />
      <main id="main" tabIndex={-1}>
        <section className="overflow-clip border-b-[3px] border-tinta pt-8 md:pt-12">
          <div className="wrap grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <div className="flex flex-col items-start pb-4 lg:pb-20">
              <nav aria-label="Ruta" className="text-sm text-malva"><a href="/" className="py-1 hover:text-magenta">{es.ui.back}</a> <span aria-hidden="true">/</span> <span aria-current="page">{s.name}</span></nav>
              <h1 className="mt-6 text-[clamp(2.2rem,1.3rem+3.4vw,4rem)] leading-[1.04] tracking-[-0.038em] lg:mt-12">{s.h1}</h1>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-malva md:text-xl">{s.intro}</p>
              <a href={whatsappUrl(s.wa)} target="_blank" rel="noopener noreferrer" className="btn btn-lleno mt-8"><WhatsappIcon /> {es.cta}</a>
            </div>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="arco mx-auto !h-[24rem] w-full max-w-[19rem] self-end lg:!h-[33rem] lg:max-w-[24rem]" aria-label={`Abrir ${p.name} ${es.ui.newTab}`} style={{ background: p.color, "--i": 0 } as CSSProperties}>
              <span className="arco-pantalla"><Image src={shot(s.project.id, "celular")} alt={`${p.name} en el celular`} fill sizes="320px" preload className="object-cover object-top" /></span>
            </a>
          </div>
        </section>

        <section className="seccion">
          <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 className="text-titulo">{s.signs.title}</h2>
              <p className="mt-5 max-w-[40ch] text-malva">{s.project.text} <a href={p.url} target="_blank" rel="noopener noreferrer" className="subrayado font-semibold text-tinta">Abrir {p.name}</a></p>
            </div>
            <ul className="flex flex-col gap-5 text-xl leading-snug">
              {s.signs.items.map((x, i) => <li key={x} data-fx="in" style={{ "--d": i } as CSSProperties} className="flex gap-4"><Check size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-magenta" />{x}</li>)}
            </ul>
          </div>
        </section>

        <section className="seccion bg-rosa">
          <div className="wrap">
            <h2 className="text-titulo">{s.includes.title}</h2>
            <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {s.includes.items.map((x, i) => <li key={x.title} data-fx="in" style={{ "--d": i % 3 } as CSSProperties}><h3 className="text-sub">{x.title}</h3><p className="mt-2 leading-relaxed text-malva">{x.text}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="seccion !pb-0">
          <div className="wrap flex flex-col gap-16">
            {s.sections.map((x) => (
              <div key={x.title} data-fx="in" className="grid gap-5 lg:grid-cols-[5fr_7fr] lg:gap-16">
                <h2 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] leading-[1.12] tracking-[-0.03em]">{x.title}</h2>
                <div className="flex max-w-[64ch] flex-col gap-4 text-lg leading-relaxed text-malva">{x.body.map((b) => <p key={b}>{b}</p>)}</div>
              </div>
            ))}
          </div>
        </section>

        <Faqs title="Preguntas frecuentes" items={s.faqs} />

        <section className="pb-24" aria-labelledby="relacionados-t">
          <div className="wrap"><h2 id="relacionados-t" className="text-sub">También puede servirte</h2></div>
          <div className="wrap mt-5 flex flex-wrap gap-3">
            {related(s.slug).map((o) => <a key={o.slug} href={`/${o.slug}`} className="btn btn-linea">{o.title} <ArrowRight size={17} aria-hidden="true" /></a>)}
          </div>
        </section>

        <Contact t={es.contact} preset={presetFor(s.slug)} />
      </main>
    </>
  );
}
