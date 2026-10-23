"use client";

import { useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { LogoMark } from "./Logo";

/**
 * Loader inicial breve (≈1,6 s) con el logo.
 * - Se renderiza en el HTML pero el CSS solo lo muestra si hay JS (html.js) y sin reduced-motion.
 * - Al terminar avisa con markIntroDone() para que el Hero haga su reveal.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      const el = root.current;
      // Si el loader no se ve (reduced-motion o sin JS), terminamos al instante
      if (!el || getComputedStyle(el).display === "none") {
        markIntroDone();
        return;
      }

      lenis?.stop();
      const finish = () => {
        lenis?.start();
        el.style.display = "none";
      };

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-loader-mark]", { yPercent: 110, duration: 0.9 })
        .from("[data-loader-word]", { yPercent: 110, duration: 0.9, stagger: 0.08 }, "<0.1")
        .fromTo("[data-loader-bar]", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, "<")
        .to("[data-loader-inner]", { yPercent: -40, opacity: 0, duration: 0.6, ease: "power3.in" }, "+=0.05")
        // Disparamos el reveal del Hero mientras la cortina sube
        .add(() => markIntroDone(), "-=0.15")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, "<")
        .add(finish);

      return () => {
        tl.kill();
        lenis?.start();
      };
    },
    { scope: root, dependencies: [lenis] },
  );

  return (
    <div
      ref={root}
      className="loader fixed inset-0 z-[100] items-center justify-center bg-negro"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div data-loader-inner className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3 overflow-hidden text-blanco-roto">
          <span data-loader-mark className="inline-block">
            <LogoMark className="h-10 w-10" />
          </span>
          <span className="flex gap-2 overflow-hidden text-3xl font-medium tracking-[-0.03em]">
            <span data-loader-word className="inline-block">
              Cimbra
            </span>
            <span data-loader-word className="inline-block font-light text-malva">
              Studio
            </span>
          </span>
        </div>
        <span className="block h-px w-40 overflow-hidden bg-white/10">
          <span data-loader-bar className="block h-full w-full origin-left bg-magenta-claro" />
        </span>
      </div>
    </div>
  );
}
