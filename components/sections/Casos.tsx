"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { cases, casesSection } from "@/content/site";
import { Draggable, gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * CASOS DE ÉXITO
 * Carrusel horizontal con Draggable + inercia (InertiaPlugin), flechas y dots.
 * - Sin JS: es un carrusel nativo con scroll horizontal y scroll-snap.
 * - Con JS: el track se arrastra con inercia y "imanta" a cada card.
 * - Entrada escalonada de izquierda a derecha al llegar a la sección.
 */
export function Casos() {
  const root = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const draggableRef = useRef<Draggable | null>(null);
  const positionsRef = useRef<number[]>([0]);
  const reducedRef = useRef(false);

  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(cases.length);

  /** Índice de la posición más cercana a un valor de x */
  const closestIndex = (x: number) => {
    const p = positionsRef.current;
    let best = 0;
    p.forEach((pos, i) => {
      if (Math.abs(pos - x) < Math.abs((p[best] ?? 0) - x)) best = i;
    });
    return best;
  };

  const { contextSafe } = useGSAP(
    () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      reducedRef.current = window.matchMedia(MQ.reduced).matches;
      setEnhanced(true);

      /** Calcula las posiciones de snap y los límites de arrastre */
      const measure = () => {
        const items = Array.from(track.children) as HTMLElement[];
        const first = items[0];
        if (!first) return { minX: 0 };
        const styles = getComputedStyle(viewport);
        const contentWidth =
          viewport.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
        const minX = -Math.max(0, track.scrollWidth - contentWidth);
        const positions = items
          .map((el) => Math.max(minX, -(el.offsetLeft - first.offsetLeft)))
          // Sin posiciones duplicadas (en pantallas anchas las últimas cards ya se ven)
          .filter((v, i, arr) => i === 0 || Math.abs(v - (arr[i - 1] ?? 0)) > 1);
        positionsRef.current = positions;
        setCount(positions.length);
        return { minX };
      };

      let { minX } = measure();

      const [drag] = Draggable.create(track, {
        type: "x",
        inertia: !reducedRef.current,
        bounds: { minX, maxX: 0 },
        edgeResistance: 0.85,
        dragResistance: 0.05,
        allowNativeTouchScrolling: true, // en mobile el scroll vertical sigue funcionando
        zIndexBoost: false,
        snap: { x: (value: number) => positionsRef.current[closestIndex(value)] ?? 0 },
        onDrag() {
          setActive(closestIndex(this.x));
        },
        onThrowUpdate() {
          setActive(closestIndex(this.x));
        },
        onDragEnd() {
          // Con reduced-motion no hay inercia: hacemos el snap manualmente
          if (reducedRef.current) {
            const i = closestIndex(this.x);
            gsap.set(track, { x: positionsRef.current[i] ?? 0 });
            this.update();
            setActive(i);
          }
        },
      });
      draggableRef.current = drag ?? null;

      // Recalcular al cambiar el tamaño
      const ro = new ResizeObserver(() => {
        ({ minX } = measure());
        drag?.applyBounds({ minX, maxX: 0 });
        const current = gsap.getProperty(track, "x") as number;
        const i = closestIndex(current);
        gsap.set(track, { x: positionsRef.current[i] ?? 0 });
        drag?.update();
        setActive(i);
      });
      ro.observe(viewport);

      // (f) Entrada escalonada de izquierda a derecha
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(track.children, {
          x: 140,
          opacity: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: viewport, start: "top 80%", once: true },
        });
      });

      return () => {
        ro.disconnect();
        drag?.kill();
        mm.revert();
      };
    },
    { scope: root },
  );

  /** Mueve el carrusel a un índice (flechas y dots) */
  const goTo = useCallback(
    (index: number) => {
      contextSafe(() => {
        const track = trackRef.current;
        const positions = positionsRef.current;
        const i = Math.max(0, Math.min(positions.length - 1, index));
        setActive(i);
        gsap.to(track, {
          x: positions[i] ?? 0,
          duration: reducedRef.current ? 0 : 1,
          ease: "expo.out",
          overwrite: true,
          onUpdate: () => {
            draggableRef.current?.update();
          },
        });
      })();
    },
    [contextSafe],
  );

  const titleId = `${casesSection.id}-titulo`;

  return (
    <section
      ref={root}
      id={casesSection.id}
      aria-labelledby={titleId}
      className="section-y relative z-10 overflow-clip bg-blanco-roto text-negro"
    >
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-3xl flex-col gap-6">
          <SectionTitle id={titleId} eyebrow={casesSection.eyebrow} title={casesSection.title} tone="light" />
          <p className="max-w-md text-base leading-relaxed text-malva-oscuro">{casesSection.description}</p>
        </div>

        {/* Flechas */}
        <div className="flex gap-3">
          {[
            { label: casesSection.prevLabel, Icon: ArrowLeft, dir: -1, disabled: active === 0 },
            { label: casesSection.nextLabel, Icon: ArrowRight, dir: 1, disabled: active >= count - 1 },
          ].map(({ label, Icon, dir, disabled }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-controls="casos-track"
              disabled={enhanced && disabled}
              onClick={() => goTo(active + dir)}
              className="grid h-14 w-14 place-items-center rounded-full border border-negro/15 text-negro transition-[background-color,color,border-color,opacity] duration-300 hover:border-magenta hover:bg-magenta hover:text-blanco-roto disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Casos de éxito"
        className={cn(
          "container-x mt-12 md:mt-16",
          // Sin JS: scroll nativo con snap. Con JS: lo maneja Draggable.
          enhanced ? "overflow-visible" : "no-scrollbar snap-x snap-mandatory overflow-x-auto",
        )}
      >
        <ul id="casos-track" ref={trackRef} className="flex w-max gap-4 md:gap-6" data-cursor>
          {cases.map((item, i) => (
            <li key={item.id} className="w-[82vw] shrink-0 snap-start sm:w-[58vw] lg:w-[min(38vw,560px)]">
              <article
                aria-roledescription="caso"
                aria-label={`${i + 1} de ${cases.length}: ${item.client}`}
                className="card-glow card-glow--light flex h-full select-none flex-col overflow-hidden p-3"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ciruela">
                  {/* 👉 Imagen del caso: reemplazar en /public/img/casos/ */}
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    draggable={false}
                    sizes="(min-width: 1024px) 38vw, (min-width: 640px) 58vw, 82vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-negro/70 px-3 py-1 text-xs font-medium text-blanco-roto backdrop-blur-md">
                    {item.sector}
                  </span>
                  <p className="absolute inset-x-4 bottom-4 flex flex-col text-blanco-roto">
                    <span className="text-metric font-medium">{item.metric}</span>
                    <span className="text-sm text-blanco-roto/85">{item.metricLabel}</span>
                  </p>
                </div>
                <div className="flex flex-1 flex-col gap-4 px-3 pb-4 pt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-magenta">{item.service}</p>
                  <h3 className="text-h3 font-medium">{item.client}</h3>
                  <p className="text-[0.95rem] leading-relaxed text-malva-oscuro">{item.summary}</p>
                  <p className="mt-auto flex items-center gap-1.5 pt-2 text-sm text-malva-oscuro">
                    <MapPin size={14} aria-hidden="true" /> {item.location}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* Dots */}
      {enhanced && count > 1 && (
        <div className="container-x mt-10 flex items-center gap-1" role="group" aria-label="Elegí un caso">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir al caso ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => goTo(i)}
              className="group grid h-8 min-w-8 place-items-center px-1"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-out-expo)]",
                  i === active ? "w-10 bg-magenta" : "w-1.5 bg-negro/25 group-hover:bg-negro/50",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
