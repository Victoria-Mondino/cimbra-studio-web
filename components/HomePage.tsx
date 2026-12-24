import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getDictionary, type Locale } from "@/content";
import { projects, shot, whatsappUrl } from "@/content/config";
import { ArchBuilder } from "./ArchBuilder";
import { Contact } from "./Contact";
import { Works } from "./Works";
import { AiDemo } from "./AiDemo";
import { GuideList } from "./GuideList";
import { ServiceTabs } from "./ServiceTabs";
import { HomeSchema } from "./JsonLd";
import { Faqs } from "./ui/Faqs";
import { WhatsappIcon } from "./ui/icons";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <HomeSchema t={t} />
      <main id="main" tabIndex={-1}>
        {/* Portada */}
        <section data-fx="view" className="portada overflow-clip border-b-[3px] border-tinta">
          <div className="wrap grid items-center gap-x-10 lg:min-h-[min(calc(100svh-4.75rem),50rem)] lg:grid-cols-[1.02fr_1fr]">
            <div className="flex flex-col items-start pb-10 pt-12 lg:py-16">
              <h1 className="text-hero">{t.hero.title}</h1>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-malva md:text-xl">{t.hero.text}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label={t.footer.services}>
                {t.services.items.map((x) => (
                  <li key={x.title}><a href={x.href} className="block rounded-full bg-rosa px-4 py-2.5 text-[0.95rem] font-medium transition-colors hover:bg-tinta hover:text-white">{x.title}</a></li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappUrl(t.waText)} target="_blank" rel="noopener noreferrer" className="btn btn-lleno"><WhatsappIcon /> {t.cta}</a>
                <a href="#trabajos" className="btn btn-linea">{t.hero.secondary}</a>
              </div>
            </div>
            {/* Trabajos reales saliendo de un arco. Los links están más abajo, en "Trabajos". */}
            <div className="vidriera" role="img" aria-label={`${t.hero.workLabel}: ${t.work.items.map((w) => projects[w.id].name).join(", ")}`}>
              <div className="vidriera-arco" />
              <div className="marco marco-a"><Image src={shot("cabanas", "escritorio")} alt="" fill sizes="(min-width: 1024px) 32vw, 60vw" className="object-cover object-top" /></div>
              <div className="marco marco-b"><Image src={shot("namy", "escritorio")} alt="" fill preload sizes="(min-width: 1024px) 42vw, 80vw" className="object-cover object-top" /></div>
              <div className="marco marco-c"><Image src={shot("hierro", "celular")} alt="" fill sizes="(min-width: 1024px) 13vw, 28vw" className="object-cover object-top" /></div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" aria-labelledby="servicios-t" className="seccion">
          <div className="wrap">
            <div data-fx="in" className="grid gap-5 lg:grid-cols-[7fr_5fr] lg:items-end">
              <h2 id="servicios-t" className="text-titulo">{t.services.title}</h2>
              <p className="max-w-[48ch] text-lg leading-relaxed text-malva">{t.services.text}</p>
            </div>
            <div className="mt-12"><ServiceTabs items={t.services.items} label={t.footer.services} /></div>
          </div>
        </section>

        <ArchBuilder t={t.build} />

        {/* Trabajos */}
        <section id="trabajos" aria-labelledby="trabajos-t" className="seccion">
          <div className="wrap">
            <div data-fx="in">
              <h2 id="trabajos-t" className="text-titulo">{t.work.title}</h2>
              <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-malva">{t.work.text}</p>
            </div>
            <div className="mt-12"><Works t={t} limit={locale === "es" ? 3 : undefined} /></div>
            {locale === "es" && <a href="/trabajos" className="btn btn-linea mt-12">Ver los seis trabajos <ArrowRight size={18} aria-hidden="true" /></a>}
          </div>
        </section>

        {/* Comparación */}
        <section aria-labelledby="comparar-t" className="seccion !pt-0">
          <div className="wrap">
            <div data-fx="in">
              <h2 id="comparar-t" className="text-titulo">{t.compare.title}</h2>
              <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-malva">{t.compare.text}</p>
            </div>
            {/* Escritorio: tabla */}
            <table className="mt-10 hidden w-full table-fixed text-left md:table">
              <thead><tr className="border-b-[3px] border-tinta"><td className="w-1/5" />{t.compare.columns.map((c) => <th key={c} scope="col" className="py-5 pr-6 text-sub font-semibold">{c}</th>)}</tr></thead>
              <tbody>
                {t.compare.rows.map((r) => (
                  <tr key={r.label} className="border-b border-linea align-top">
                    <th scope="row" className="py-5 pr-6 font-semibold">{r.label}</th>
                    {r.cells.map((c) => <td key={c} className="py-5 pr-6 leading-relaxed text-malva">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Celular: una ficha por opción */}
            <div className="mt-10 flex flex-col gap-10 md:hidden">
              {t.compare.columns.map((c, i) => (
                <div key={c}>
                  <h3 className="border-b-[3px] border-tinta pb-3 text-sub">{c}</h3>
                  <dl>{t.compare.rows.map((r) => <div key={r.label} className="border-b border-linea py-3.5"><dt className="font-semibold">{r.label}</dt><dd className="mt-0.5 text-malva">{r.cells[i]}</dd></div>)}</dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rubros */}
        <section aria-labelledby="rubros-t" className="seccion bg-rosa">
          <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div className="self-start lg:sticky lg:top-32">
              <h2 id="rubros-t" className="text-titulo">{t.trades.title}</h2>
              <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-malva">{t.trades.text}</p>
            </div>
            <ul>
              {t.trades.items.map((x) => (
                <li key={x.title} data-fx="in" className="border-t border-tinta/20 py-7 last:border-b">
                  <h3 className="text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] leading-tight tracking-[-0.03em]">{x.title}</h3>
                  <p className="mt-2 max-w-[54ch] leading-relaxed text-malva lg:text-lg">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Google e IA */}
        <section id="google" aria-labelledby="google-t" className="seccion bg-tinta text-white">
          <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col items-start gap-6">
              <h2 id="google-t" className="text-titulo">{t.search.title}</h2>
              <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">{t.search.text}</p>
              <ul className="mt-2 w-full">
                {t.search.points.map((p) => (
                  <li key={p.title} className="border-t border-white/25 py-5"><h3 className="text-xl tracking-[-0.02em]">{p.title}</h3><p className="mt-1 leading-relaxed text-white/80">{p.text}</p></li>
                ))}
              </ul>
              <p className="max-w-[52ch] font-medium leading-relaxed">{t.search.note}</p>
              {t.search.link && <a href={t.search.link.href} className="btn bg-white text-tinta hover:bg-rosa">{t.search.link.label} <ArrowRight size={18} aria-hidden="true" /></a>}
            </div>
            <div className="self-center"><AiDemo t={t.search.demo} /></div>
          </div>
        </section>

        {/* Países y medios de pago */}
        <section aria-labelledby="paises-t" className="seccion !pb-0">
          <div className="wrap">
            <div data-fx="in" className="grid gap-5 lg:grid-cols-[7fr_5fr] lg:items-end">
              <h2 id="paises-t" className="text-titulo">{t.countries.title}</h2>
              <p className="max-w-[48ch] text-lg leading-relaxed text-malva">{t.countries.text}</p>
            </div>
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {t.countries.items.map((x, i) => (
                <li key={x.title} data-fx="in" style={{ "--d": i % 3 } as CSSProperties} className="border-t border-linea py-6">
                  <h3 className="text-sub">{x.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-malva">{x.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-[70ch] text-malva">{t.countries.note}</p>
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso" aria-labelledby="proceso-t" className="seccion !pb-0">
          <div className="wrap">
            <h2 id="proceso-t" className="text-titulo">{t.process.title}</h2>
            <ol data-fx="view" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {t.process.steps.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true" className="grid h-16 w-12 place-items-center rounded-t-full border-[2.5px] border-b-0 border-tinta pt-3 text-xl font-semibold text-magenta">{i + 1}</span>
                  <span aria-hidden="true" className="trazo block h-[2.5px] bg-tinta" style={{ "--i": i } as CSSProperties} />
                  <h3 className="mt-5 text-sub">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-malva">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Faqs title={t.faq.title} items={t.faq.items} />

        {locale === "es" && (
          <section aria-labelledby="guias-t" className="seccion bg-rosa">
            <div className="wrap">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                <h2 id="guias-t" className="text-titulo">Guías para arrancar hoy</h2>
                <a href="/guias" className="btn btn-linea !border-tinta/30">Ver todas <ArrowRight size={18} aria-hidden="true" /></a>
              </div>
              <GuideList />
            </div>
          </section>
        )}
        <Contact t={t.contact} />
      </main>
    </>
  );
}
