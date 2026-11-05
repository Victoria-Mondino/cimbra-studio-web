"use client";

import { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { media } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Parallax } from "@/components/ui/Parallax";

/**
 * PROCESO
 * Auditoría → Estrategia → Desarrollo en WordPress → SEO y medición.
 * La línea magenta se dibuja con el scroll (scaleY con scrub) y cada paso se "enciende" al alcanzarlo.
 * Sin JS o con reduced-motion la línea aparece completa.
 */
type ProcesoProps = {
  processSection: Dictionary["processSection"];
  processSteps: Dictionary["processSteps"];
  imageAlt: string;
  labels: { step: string; deliverablesOf: string };
};

export function Proceso({ processSection, processSteps, imageAlt, labels }: ProcesoProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const list = root.current?.querySelector("[data-steps]");
        if (!list) return;

        // (k) Línea de progreso que se dibuja con el scroll
        gsap.fromTo(
          "[data-progress-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: true },
          },
        );

        // Cada paso entra al llegar y su número se "enciende" cuando la línea lo alcanza
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.from(step, {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: step, start: "top 85%", once: true },
          });
          ScrollTrigger.create({
            trigger: step,
            start: "top 65%",
            end: "max", // queda encendido hasta el final de la página
            toggleClass: { targets: step, className: "is-active" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const titleId = `${processSection.id}-titulo`;

  return (
    <section
      ref={root}
      id={processSection.id}
      aria-labelledby={titleId}
      className="bg-ciruela-gradient grain section-y relative z-10"
    >
      <div className="container-x relative z-[2] grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28">
            <SectionTitle
              id={titleId}
              eyebrow={processSection.eyebrow}
              title={processSection.title}
              titleClassName="text-[clamp(2.3rem,1.3rem+3.2vw,4.75rem)]"
            />
            <p className="max-w-md text-base leading-relaxed text-malva">{processSection.description}</p>
            {/* 👉 Imagen: reemplazar /public/img/proceso-niebla.webp */}
            <Parallax amount={10} className="hidden aspect-square w-full max-w-sm rounded-full border border-white/10 lg:block">
              <Image src={media.proceso.src} alt={imageAlt} fill sizes="384px" className="object-cover" />
            </Parallax>
          </div>
        </div>

        <ol data-steps className="relative flex flex-col gap-14 md:gap-20 lg:col-span-6 lg:col-start-7">
          {/* Línea base + línea que se dibuja */}
          <span aria-hidden="true" className="absolute bottom-2 left-[23px] top-2 w-px bg-white/15">
            <span data-progress-line className="block h-full w-full origin-top bg-magenta-claro" />
          </span>

          {processSteps.map((step) => (
            <li key={step.id} data-step className="group relative grid grid-cols-[48px_1fr] gap-6 md:gap-8">
              <span
                aria-hidden="true"
                className="relative z-[1] grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-negro text-sm tabular-nums text-blanco-roto transition-[background-color,border-color] duration-500 group-[.is-active]:border-magenta-claro group-[.is-active]:bg-magenta"
              >
                {step.number}
              </span>
              <div className="flex flex-col gap-4 pt-1.5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-malva">{step.duration}</p>
                <h3 className="text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em] text-blanco-roto">
                  <span className="sr-only">
                    {labels.step} {step.number}:{" "}
                  </span>
                  {step.title}
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-malva">{step.description}</p>
                <ul className="flex flex-wrap gap-2 pt-1" aria-label={`${labels.deliverablesOf} ${step.title}`}>
                  {step.deliverables.map((d) => (
                    <li
                      key={d}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-sm text-blanco-roto/90"
                    >
                      <Check size={14} aria-hidden="true" className="text-magenta-claro" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
