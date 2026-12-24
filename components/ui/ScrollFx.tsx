"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Efectos de scroll sin librerías (~1 KB). Escribe el avance (0 a 1) en la variable CSS --p
 * y el movimiento se define en globals.css:
 *  - data-fx="pin":   avance mientras una escena queda fija en pantalla
 *  - data-fx="view":  avance desde que el elemento entra hasta que sale
 *  - data-fx="stack": cuánto lo tapó la tarjeta siguiente
 *  - data-fx="in":    aparece una vez al entrar
 * Con "reducir movimiento" no hace nada: todo se ve en su estado final.
 */
export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-fx]:not([data-fx=in])")];
    const ins = [...document.querySelectorAll<HTMLElement>("[data-fx=in]")];

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      // Primero se mide todo y después se escribe, para no forzar al navegador a recalcular
      const values = els.map((el) => {
        const r = el.getBoundingClientRect();
        if (el.dataset.fx === "pin") return clamp(-r.top / Math.max(1, r.height - vh));
        if (el.dataset.fx === "stack") {
          const next = el.nextElementSibling?.getBoundingClientRect();
          return next ? clamp(1 - (next.top - r.top) / r.height) : 0;
        }
        return clamp((vh - r.top) / (vh + r.height));
      });
      els.forEach((el, i) => el.style.setProperty("--p", values[i]!.toFixed(4)));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };

    // Solo se esconde lo que todavía está más abajo de la pantalla
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove("espera"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -10% 0px" });
    ins.forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("espera"); io.observe(el); }
    });

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
