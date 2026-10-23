"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

/**
 * Cursor custom: punto + aro que sigue al mouse con inercia.
 * Solo en desktop con mouse y sin reduced-motion (gsap.matchMedia).
 * Crece sobre links, botones y elementos con [data-cursor].
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.finePointer, () => {
      const d = dot.current;
      const r = ring.current;
      if (!d || !r) return;

      document.documentElement.classList.add("has-cursor");
      gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

      // quickTo: setters optimizados para animar en cada mousemove
      const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
      const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
      const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
      const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });

      let visible = false;
      const onMove = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
        }
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
      };
      const onLeave = () => {
        visible = false;
        gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
      };
      const interactive = "a, button, [role='button'], [data-cursor], summary, label";
      const onOver = (e: PointerEvent) => {
        const hit = (e.target as Element | null)?.closest(interactive);
        gsap.to(r, { scale: hit ? 1.8 : 1, backgroundColor: hit ? "rgba(224,53,127,0.15)" : "rgba(0,0,0,0)", duration: 0.35 });
        gsap.to(d, { scale: hit ? 0 : 1, duration: 0.25 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerover", onOver, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);

      return () => {
        document.documentElement.classList.remove("has-cursor");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerover", onOver);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => mm.revert();
  });

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border border-magenta-claro/70 opacity-0 mix-blend-difference md:block"
      />
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-magenta-claro opacity-0 md:block"
      />
    </>
  );
}
