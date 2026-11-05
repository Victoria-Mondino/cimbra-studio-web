"use client";

import { useRef } from "react";
import type { RichTitle } from "@/content/types";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  id: string;
  title: RichTitle;
  eyebrow?: string;
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
};

/**
 * Título H2 de cada sección con reveal por máscara:
 * SplitText divide en líneas, cada línea queda dentro de una máscara (overflow hidden)
 * y sube de translateY 100% a 0 al entrar en pantalla.
 * Sin JS o con reduced-motion el título se ve normal.
 */
export function SectionTitle({ id, title, eyebrow, tone = "dark", className, titleClassName }: SectionTitleProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const h2 = root.current?.querySelector("h2");
      const eyebrowEl = root.current?.querySelector("[data-eyebrow]");
      if (!h2) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        if (eyebrowEl) {
          gsap.from(eyebrowEl, {
            opacity: 0,
            y: 12,
            duration: 0.8,
            scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
          });
        }
        SplitText.create(h2, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          // onSplit se vuelve a ejecutar si cambia el ancho: devolvemos la animación para que GSAP la sincronice
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: h2, start: "top 88%", once: true },
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("flex flex-col gap-5", className)}>
      {eyebrow && (
        <p data-eyebrow className={cn("eyebrow", tone === "dark" ? "text-malva" : "text-malva-oscuro")}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "text-h2 font-medium",
          tone === "dark" ? "text-blanco-roto" : "text-negro",
          titleClassName,
        )}
      >
        {title.map((seg, i) => (
          <span key={i}>
            {seg.accent ? (
              <span className={tone === "dark" ? "text-magenta-claro" : "text-magenta"}>{seg.text}</span>
            ) : (
              seg.text
            )}
            {i < title.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
    </div>
  );
}
