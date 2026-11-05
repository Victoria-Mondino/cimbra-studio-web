"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { site } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";

/**
 * Header sticky:
 * - Fondo con blur y achique al scrollear.
 * - Menú hamburguesa animado a pantalla completa en mobile (accesible: aria-expanded,
 *   Escape para cerrar, foco atrapado dentro del panel y devuelto al botón al cerrar).
 */
type HeaderProps = {
  nav: Dictionary["nav"];
  headerCta: Dictionary["headerCta"];
  homePath: string;
  ui: Pick<Dictionary["ui"], "mainNav" | "mobileNav" | "openMenu" | "closeMenu" | "goHome">;
};

export function Header({ nav, headerCta, homePath, ui }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const lenis = useLenis();

  // Achique al scrollear (listener pasivo + rAF, sin re-renders innecesarios)
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 40));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Timeline del menú mobile (se crea una vez y se reproduce / revierte)
  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
        .set(panelRef.current, { visibility: "visible" })
        .fromTo(
          panelRef.current,
          { clipPath: "circle(0% at calc(100% - 40px) 40px)" },
          { clipPath: "circle(150% at calc(100% - 40px) 40px)", duration: reduced ? 0 : 0.9 },
        )
        .from(
          "[data-menu-item]",
          { yPercent: 120, opacity: 0, duration: reduced ? 0 : 0.8, stagger: 0.06, ease: "expo.out" },
          reduced ? 0 : "-=0.45",
        );
    },
    { scope: panelRef },
  );

  const close = useCallback(() => setOpen(false), []);

  // Solo reaccionamos a cambios reales de "open" (no al montar), para no pisar el stop() del Loader
  const wasOpen = useRef(false);
  useEffect(() => {
    const t = tl.current;
    if (!t || open === wasOpen.current) return;
    wasOpen.current = open;
    if (open) {
      t.timeScale(1).play();
      lenis?.stop();
      // Foco al primer link del panel
      panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else {
      t.timeScale(1.6).reverse();
      lenis?.start();
    }
  }, [open, lenis]);

  // Escape cierra y Tab queda atrapado dentro del panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
          (el): el is HTMLElement => !!el,
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Si se agranda la pantalla a desktop con el menú abierto, lo cerramos
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,padding,border-color,backdrop-filter] duration-500 ease-[var(--ease-out-expo)]",
          "border-b border-transparent",
          scrolled && !open && "border-white/10 bg-negro/60 backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between gap-6 transition-[padding] duration-500 ease-[var(--ease-out-expo)]",
            scrolled ? "py-3" : "py-5 md:py-7",
          )}
        >
          <a href={homePath} aria-label={`${site.name}, ${ui.goHome}`} className="relative z-[60] text-blanco-roto">
            <Logo />
          </a>

          {/* Navegación desktop */}
          <nav aria-label={ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-full px-4 py-2 text-sm text-blanco-roto/80 transition-colors duration-300 hover:bg-white/10 hover:text-blanco-roto"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button href={headerCta.href} size="sm" className="hidden sm:inline-flex">
              {headerCta.label}
            </Button>

            {/* Botón hamburguesa (mobile y tablet) */}
            <button
              ref={toggleRef}
              type="button"
              className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? ui.closeMenu : ui.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-full bg-blanco-roto transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    open && "translate-y-[5.25px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-full bg-blanco-roto transition-transform duration-500 ease-[var(--ease-out-expo)]",
                    open && "-translate-y-[5.25px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Menú mobile a pantalla completa */}
      <div
        id="menu-mobile"
        ref={panelRef}
        data-lenis-prevent
        inert={!open}
        className="bg-ciruela-gradient grain invisible fixed inset-0 z-[55] flex flex-col overflow-y-auto px-6 pb-10 pt-28 lg:hidden"
        style={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
      >
        <nav aria-label={ui.mobileNav} className="relative z-[2] flex-1">
          <ul className="flex flex-col gap-2">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  data-menu-item
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline gap-4 py-1 text-[clamp(2.4rem,10vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-blanco-roto"
                >
                  <span className="text-sm font-normal text-malva">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-item className="relative z-[2] mt-10 flex flex-col gap-6">
          <Button href={headerCta.href} onClick={close} className="self-start">
            {headerCta.label}
          </Button>
          <div className="flex flex-col gap-1 text-sm text-malva">
            <a href={`mailto:${site.contact.email}`} className="text-blanco-roto">
              {site.contact.email}
            </a>
            <a href={site.contact.phoneHref}>{site.contact.phone}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
