"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { debounce } from "@/lib/utils";

/**
 * El espacio del header fijo lo da el CSS (scroll-margin-top en globals.css),
 * que Lenis respeta. Así funciona igual con y sin JS.
 */

/**
 * Smooth scroll global con Lenis, sincronizado con ScrollTrigger vía gsap.ticker.
 *
 * - Con prefers-reduced-motion: Lenis queda con smoothWheel desactivado (scroll nativo).
 * - Intercepta los clicks en links internos (href="#...") y usa lenis.scrollTo.
 * - Refresca ScrollTrigger cuando cargan fuentes, imágenes, videos y al redimensionar.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  // Arranca en false para que el render del servidor y del cliente coincidan (sin errores de hidratación)
  const [reduced, setReduced] = useState(false);

  // Detectar prefers-reduced-motion recién en el cliente
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lenis se mueve con el ticker de GSAP (un solo requestAnimationFrame para todo)
  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  // ScrollTrigger.refresh() cuando cambian las medidas de la página
  useEffect(() => {
    const refresh = debounce(() => ScrollTrigger.refresh(), 200);

    // 1) Fuentes cargadas
    document.fonts?.ready.then(refresh).catch(() => {});
    // 2) Todo cargado (imágenes iniciales)
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    // 3) Imágenes y videos que cargan después (lazy). El evento "load" no burbujea: usamos captura.
    const onMediaLoad = (e: Event) => {
      const t = e.target;
      if (t instanceof HTMLImageElement || t instanceof HTMLVideoElement) refresh();
    };
    document.addEventListener("load", onMediaLoad, true);
    document.addEventListener("loadedmetadata", onMediaLoad, true);
    // 4) Resize con debounce
    window.addEventListener("resize", refresh);

    return () => {
      refresh.cancel();
      document.removeEventListener("load", onMediaLoad, true);
      document.removeEventListener("loadedmetadata", onMediaLoad, true);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.1,
        autoRaf: false,
        smoothWheel: !reduced,
        // Los paneles con scroll propio (menú mobile) usan data-lenis-prevent
        prevent: (node: HTMLElement) => node.hasAttribute("data-lenis-prevent"),
      }}
    >
      <ScrollSync />
      <AnchorLinks reduced={reduced} />
      {children}
    </ReactLenis>
  );
}

/** Avisa a ScrollTrigger en cada frame de scroll de Lenis */
function ScrollSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

/**
 * Links internos con scroll suave (lenis.scrollTo).
 * Sin JS los links funcionan igual porque son <a href="#seccion"> reales.
 */
function AnchorLinks({ reduced }: { reduced: boolean }) {
  const lenis = useLenis();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      // Solo links a la MISMA página ("#contacto", "/#contacto" o "/" estando en la home)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (!url.hash && link.getAttribute("href") !== "/") return;

      const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
      if (url.hash && !target) return;

      e.preventDefault();
      if (target) {
        scrollToElement(target, { lenis, reduced });
        history.replaceState(null, "", url.hash);
      } else {
        // Logo → volver arriba
        if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate: reduced });
        else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        history.replaceState(null, "", "/");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis, reduced]);

  return null;
}

type ScrollOptions = { lenis?: ReturnType<typeof useLenis>; reduced?: boolean };

/** Scrollea a un elemento y le pasa el foco (accesibilidad: el lector de pantalla sigue el salto). */
export function scrollToElement(target: HTMLElement, { lenis, reduced }: ScrollOptions = {}) {
  const focusTarget = () => {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  if (lenis) {
    lenis.scrollTo(target, {
      duration: 1.4,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      immediate: reduced,
      force: true, // funciona aunque Lenis esté frenado (ej: al cerrar el menú mobile)
      onComplete: focusTarget,
    });
  } else {
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    focusTarget();
  }
}
