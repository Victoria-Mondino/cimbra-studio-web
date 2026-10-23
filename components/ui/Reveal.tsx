"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Selector de los hijos a animar en cascada (por defecto, los marcados con data-reveal) */
  selector?: string;
  y?: number;
  x?: number;
  stagger?: number;
  start?: string;
  as?: "div" | "ul" | "ol";
};

/**
 * Entrada en cascada para grupos de elementos (cards, items de lista).
 * Envuelve contenido de Server Components: el HTML llega completo y visible,
 * y la animación solo se agrega en el cliente (sin JS no se oculta nada).
 */
export function Reveal({
  children,
  className,
  selector = "[data-reveal]",
  y = 60,
  x = 0,
  stagger = 0.1,
  start = "top 82%",
  as: Tag = "div",
}: RevealProps) {
  const root = useRef<HTMLDivElement & HTMLUListElement & HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const items = gsap.utils.toArray<HTMLElement>(selector, root.current);
        if (!items.length) return;
        gsap.from(items, {
          y,
          x,
          opacity: 0,
          duration: 1.1,
          stagger,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root.current, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={cn(className)}>
      {children}
    </Tag>
  );
}
