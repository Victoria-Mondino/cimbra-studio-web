import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { projects, shot, type ProjectId } from "@/content/config";
import type { Dictionary } from "@/content/types";

/** Proyectos pensados para usarse en el celular: se muestran así */
const phoneFirst = new Set<ProjectId>(["belleza", "clinica"]);

/** Tarjetas de proyectos que se apilan con el scroll. */
export function Works({ t, limit, heading: Heading = "h3" }: { t: Dictionary; limit?: number; heading?: "h2" | "h3" }) {
  const items = t.work.items.slice(0, limit);
  return (
            <ul className="pila">
              {items.map((w, i) => {
                const p = projects[w.id];
                return (
                  <li key={w.id} data-fx="stack" style={{ "--i": i } as CSSProperties}>
                    <article className="tarjeta grid overflow-hidden rounded-[1.75rem] md:min-h-[27rem] md:grid-cols-[5fr_7fr] lg:min-h-[33rem]" style={{ "--color": p.color } as CSSProperties}>
                      <div className="flex flex-col items-start p-7 md:p-10 lg:p-12">
                        <p className="font-medium">{w.kind}</p>
                        <Heading className="mt-2 text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.05] tracking-[-0.035em]">{p.name}</Heading>
                        <p className="mt-4 max-w-[42ch] leading-relaxed lg:text-lg">{w.text}</p>
                        <ul className="mt-6 flex flex-col gap-2.5">
                          {w.features.map((f) => <li key={f} className="flex gap-3"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0" />{f}</li>)}
                        </ul>
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-tinta text-white hover:bg-magenta md:mt-auto">{t.work.visit} {p.name} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> {t.ui.newTab}</span></a>
                      </div>
                      <div className="relative min-h-[17rem] overflow-hidden">
                        {phoneFirst.has(w.id) ? (
                          <div className="absolute left-1/2 top-[11%] h-full w-[min(17rem,56%)] -translate-x-1/2 overflow-hidden rounded-t-[1.6rem] shadow-[0_0_0_7px_var(--color-tinta)]">
                            <Image src={shot(w.id, "celular")} alt={`${p.name}: ${w.kind}`} fill sizes="272px" className="object-cover object-top" />
                          </div>
                        ) : (
                          <>
                            <div className="absolute bottom-0 left-7 right-0 top-0 overflow-hidden rounded-tl-2xl md:left-0 md:top-12">
                              <Image src={shot(w.id, "escritorio")} alt={`${p.name}: ${w.kind}`} fill sizes="(min-width: 768px) 55vw, 92vw" className="object-cover object-left-top" />
                            </div>
                            <div data-fx="view" className="flota absolute -bottom-10 right-[7%] hidden aspect-[9/17] w-[26%] overflow-hidden rounded-[1.4rem] shadow-[0_0_0_6px_var(--color-tinta)] lg:block">
                              <Image src={shot(w.id, "celular")} alt="" fill sizes="210px" className="object-cover object-top" />
                            </div>
                          </>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
  );
}
