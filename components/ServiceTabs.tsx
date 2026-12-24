"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { projects, shot } from "@/content/config";
import type { Dictionary } from "@/content/types";

/** Explorador de servicios: se elige a la izquierda y se ve a la derecha (patrón de pestañas accesible). */
export function ServiceTabs({ items, label }: { items: Dictionary["services"]["items"]; label: string }) {
  const [on, setOn] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (on + step + items.length) % items.length;
    setOn(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[4fr_8fr]">
      <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey} className="pestanas">
        {items.map((s, i) => (
          <button key={s.title} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`serv-${i}`} aria-selected={on === i} aria-controls={`serv-panel-${i}`} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}
            className={`cursor-pointer text-left font-semibold tracking-[-0.02em] transition-colors max-lg:shrink-0 max-lg:rounded-full max-lg:px-5 max-lg:py-3 lg:border-b lg:border-linea lg:py-6 lg:text-[1.6rem] lg:leading-tight ${on === i ? "text-magenta max-lg:bg-magenta max-lg:text-white" : "hover:text-magenta max-lg:bg-rosa"}`}>
            {s.title}
          </button>
        ))}
      </div>
      {items.map((s, i) => (
        <div key={s.title} role="tabpanel" id={`serv-panel-${i}`} aria-labelledby={`serv-${i}`} hidden={on !== i} className="panel-servicio min-h-[34rem] overflow-hidden rounded-[1.75rem] bg-rosa">
          <div className="grid h-full md:grid-cols-[1fr_1fr]">
            <div className="flex flex-col items-start p-7 md:p-10">
              <h3 className="text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-[1.06] tracking-[-0.035em]">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-malva lg:text-lg">{s.text}</p>
              <ul className="mt-6 flex flex-col gap-2.5">{s.bullets.map((b) => <li key={b} className="flex gap-3"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-magenta" />{b}</li>)}</ul>
              <a href={s.href} className="btn btn-lleno mt-8 md:mt-auto">{s.more} <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <div className="relative min-h-[20rem] overflow-hidden" style={{ background: projects[s.project].color }}>
              <div className="absolute left-1/2 top-[13%] h-full w-[min(16.5rem,62%)] -translate-x-1/2 overflow-hidden rounded-t-[1.6rem] shadow-[0_0_0_7px_var(--color-tinta)]">
                <Image src={shot(s.project, "celular")} alt={projects[s.project].name} fill sizes="264px" className="object-cover object-top" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
