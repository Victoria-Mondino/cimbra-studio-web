"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Desplazamiento en yPercent en desktop (en mobile se usa un tercio) */
  amount?: number;
  /** Escala extra para que no se vean bordes al desplazar */
  scale?: number;
};

/**
 * Parallax con scrub: el contenido interno se mueve en Y más lento que el scroll.
 * Desktop: desplazamiento completo. Mobile: mínimo. Reduced-motion: nada.
 */
export function Parallax({ children, className, amount = 12, scale = 1.15 }: ParallaxProps) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const build = (a: number) => {
        gsap.fromTo(
          inner.current,
          { yPercent: -a, scale },
          {
            yPercent: a,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      };
      mm.add(MQ.desktop, () => build(amount));
      mm.add(MQ.mobile, () => build(amount / 3));
      return () => mm.revert();
    },
    { scope: root, dependencies: [amount, scale] },
  );

  return (
    <div ref={root} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
