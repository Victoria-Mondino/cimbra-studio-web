"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type AccordionItem = { id: string; question: string; answer: string };

type AccordionProps = {
  items: ReadonlyArray<AccordionItem>;
  /** Índice abierto al cargar (null = todos cerrados) */
  defaultOpen?: number | null;
  /** Nivel de encabezado para cada pregunta (H3 dentro de una sección con H2) */
  headingLevel?: 3 | 4;
  tone?: "dark" | "light";
};

/**
 * Acordeón accesible (patrón WAI-ARIA):
 * - Cada pregunta es un <button> con aria-expanded y aria-controls dentro de un encabezado.
 * - Cada respuesta es una region con aria-labelledby.
 * - Flechas ↑/↓, Inicio y Fin mueven el foco entre preguntas.
 * - La apertura se anima con GSAP (height auto). Sin JS todas las respuestas quedan visibles.
 */
export function Accordion({ items, defaultOpen = 0, headingLevel = 3, tone = "light" }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const root = useRef<HTMLDivElement>(null);
  const Heading = `h${headingLevel}` as const;
  const isFirstRender = useRef(true);

  // Anima la altura de los paneles cada vez que cambia el abierto
  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-acc-panel]", root.current);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = isFirstRender.current || reduced ? 0 : 0.6;
      isFirstRender.current = false;
      panels.forEach((panel, i) => {
        const isOpen = i === openIndex;
        gsap.to(panel, {
          height: isOpen ? "auto" : 0,
          autoAlpha: isOpen ? 1 : 0, // autoAlpha también oculta con visibility (lectores de pantalla)
          duration,
          ease: "expo.out",
          overwrite: true,
        });
      });
    },
    { scope: root, dependencies: [openIndex], revertOnUpdate: false },
  );

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const buttons = root.current?.querySelectorAll<HTMLButtonElement>("[data-acc-trigger]");
    if (!buttons?.length) return;
    let next: number | null = null;
    if (e.key === "ArrowDown") next = (index + 1) % buttons.length;
    if (e.key === "ArrowUp") next = (index - 1 + buttons.length) % buttons.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    if (next !== null) {
      e.preventDefault();
      buttons[next]?.focus();
    }
  };

  const dark = tone === "dark";

  return (
    <div ref={root} className={cn("border-t", dark ? "border-white/15" : "border-negro/15")}>
      {items.map((item, i) => {
        const isOpen = i === openIndex;
        const triggerId = `${item.id}-pregunta`;
        const panelId = `${item.id}-respuesta`;
        return (
          <div key={item.id} className={cn("border-b", dark ? "border-white/15" : "border-negro/15")}>
            <Heading className="m-0">
              <button
                id={triggerId}
                data-acc-trigger
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 py-6 text-left text-h3 font-medium md:py-7",
                  dark ? "text-blanco-roto" : "text-negro",
                )}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-out-expo)]",
                    isOpen
                      ? "rotate-45 border-magenta bg-magenta text-blanco-roto"
                      : dark
                        ? "border-white/20 group-hover:border-white/50"
                        : "border-negro/20 group-hover:border-negro/50",
                  )}
                >
                  <Plus size={18} />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-acc-panel
              // Solo se colapsan si hay JS (regla html.js en globals.css); sin JS se leen todas
              data-acc-collapsed={i === defaultOpen ? undefined : ""}
              className="overflow-hidden"
            >
              <p className={cn("max-w-2xl pb-7 pr-14 text-[0.98rem] leading-relaxed", dark ? "text-malva" : "text-malva-oscuro")}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
