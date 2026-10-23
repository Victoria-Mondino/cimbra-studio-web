"use client";

/**
 * Registro ÚNICO de GSAP y sus plugins.
 * Todos los componentes importan gsap desde acá, nunca directo de "gsap",
 * así nos aseguramos de que los plugins estén registrados una sola vez.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin, useGSAP);
  // Evita refrescos al mostrarse/ocultarse la barra del navegador en mobile
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

/** Media queries compartidas para gsap.matchMedia() */
export const MQ = {
  /** Desktop con animaciones completas */
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  /** Mobile con animaciones livianas */
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  /** Cualquier tamaño, con animaciones */
  motion: "(prefers-reduced-motion: no-preference)",
  /** El usuario pidió reducir movimiento: todo estático */
  reduced: "(prefers-reduced-motion: reduce)",
  /** Puntero preciso (mouse) para cursor custom y efecto magnético */
  finePointer: "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, SplitText, Draggable, InertiaPlugin, useGSAP };
