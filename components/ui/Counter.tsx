"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type CounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  /** Formato de números del idioma (es-AR usa punto de miles, en-US coma) */
  locale?: string;
};


/**
 * Contador que cuenta de 0 al valor final al entrar en pantalla.
 * - El HTML del servidor ya trae el valor final (SEO y sin JS).
 * - Los lectores de pantalla leen siempre el valor final (sr-only); el número animado es aria-hidden.
 */
export function Counter({ value, prefix = "", suffix = "", className, locale = "es-AR" }: CounterProps) {
  const format = (n: number) => Math.round(n).toLocaleString(locale);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = numRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const obj = { v: 0 };
        el.textContent = format(0);
        gsap.to(obj, {
          v: value,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(obj.v);
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        return () => {
          el.textContent = format(value);
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value] },
  );

  const finalText = `${prefix}${format(value)}${suffix}`;

  return (
    <span className={cn("tabular-nums", className)}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true">
        {prefix}
        <span ref={numRef}>{format(value)}</span>
        {suffix}
      </span>
    </span>
  );
}
