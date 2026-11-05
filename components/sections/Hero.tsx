"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { media } from "@/content/config";
import type { Dictionary } from "@/content/types";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { Button } from "@/components/ui/Button";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";

/** Colores del acento del H1 (deben coincidir con los tokens de globals.css) */
const WHITE = "#f7f7f7";
const MAGENTA = "#e0357f";

/**
 * HERO
 * - Único H1 de la página.
 * - Video 3D de fondo (con poster optimizado por next/image y preload: es el LCP).
 * - Reveal del H1 por palabras (opacidad 0.15 → 1, stagger 0.04) cuando termina el loader.
 * - Efecto cortina: el hero queda pinneado y la sección de servicios sube y lo tapa,
 *   mientras el hero se achica levemente y se oscurece.
 */
type HeroProps = {
  hero: Dictionary["hero"];
  /** aria-label de la lista de avatares */
  avatarsLabel: string;
};

export function Hero({ hero, avatarsLabel }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add(
        { motion: MQ.motion, desktop: MQ.desktop },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          /* ---------- (c) Reveal del H1 por palabras ---------- */
          const h1 = section.querySelector("h1");
          const split = h1 ? SplitText.create(h1, { type: "words", wordsClass: "hero-word" }) : null;
          const words = split?.words ?? [];
          const accents = words.filter((w) => w.closest("[data-accent]"));

          // La bajada arranca atenuada (no invisible): así cuenta para el LCP desde el primer paint
          gsap.set(words, { opacity: 0.15 });
          gsap.set("[data-hero-dim]", { opacity: 0.15 });
          gsap.set(accents, { color: WHITE });
          gsap.set("[data-hero-fade]", { opacity: 0, y: 30 });
          gsap.set("[data-hero-media]", { scale: 1.12, opacity: 0 });

          const intro = gsap.timeline({ paused: true });
          intro
            .to("[data-hero-media]", { scale: 1, opacity: 1, duration: 2.2, ease: "expo.out" }, 0)
            .to(words, { opacity: 1, duration: 0.9, stagger: 0.04, ease: "power2.out" }, 0.1)
            // Las palabras clave terminan en magenta
            .to(accents, { color: MAGENTA, duration: 0.8, ease: "power2.out" }, ">-0.3")
            .to("[data-hero-dim]", { opacity: 1, duration: 1, ease: "power2.out" }, 0.35)
            .to("[data-hero-fade]", { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.45);

          const unsubscribe = onIntroDone(() => intro.play());

          /* ---------- (d) Cortina + (h) parallax del render ---------- */
          const curtain = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              pin: true,
              pinSpacing: false, // la sección siguiente sube por encima
              scrub: true,
            },
          });
          curtain
            .to("[data-hero-inner]", { scale: desktop ? 0.9 : 0.95, borderRadius: 32, ease: "none" }, 0)
            .to("[data-hero-shade]", { opacity: 0.75, ease: "none" }, 0)
            .to("[data-hero-parallax]", { yPercent: desktop ? 18 : 6, ease: "none" }, 0);

          return () => {
            unsubscribe();
            split?.revert();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="inicio"
      aria-labelledby="hero-title"
      className="relative z-0 min-h-svh overflow-clip bg-negro"
    >
      <div data-hero-inner className="grain relative flex min-h-svh flex-col overflow-hidden will-change-transform">
        {/* Render 3D de fondo — 👉 reemplazar en /public/video/hero-flor-3d.(webm|mp4) */}
        <div data-hero-parallax className="absolute inset-0 -z-10">
          <div data-hero-media className="absolute inset-0">
            <Image
              src={media.hero.poster}
              alt=""
              fill
              preload // equivalente moderno de `priority`: es el único recurso precargado de la página
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[70%_50%]"
            />
            <BackgroundVideo media={media.hero} priority className="absolute inset-0 object-[70%_50%]" />
          </div>
          {/* Degradés para legibilidad del texto */}
          <div className="absolute inset-0 bg-gradient-to-r from-negro via-negro/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-negro to-transparent" />
          {/* En mobile el texto queda sobre el render: oscurecemos un poco más */}
          <div className="absolute inset-0 bg-negro/45 md:hidden" />
        </div>

        <div className="container-x relative z-[2] flex flex-1 flex-col justify-end gap-10 pb-24 pt-32 md:gap-14 md:pb-28 md:pt-40">
          <div className="flex max-w-6xl flex-col gap-6 md:gap-8">
            <p data-hero-fade className="eyebrow text-malva">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="text-[clamp(2.5rem,1.2rem+5vw,6.4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-blanco-roto"
            >
              {hero.title.map((seg, i) => (
                <span key={i}>
                  {"accent" in seg && seg.accent ? (
                    <span data-accent className="text-magenta-claro">
                      {seg.text}
                    </span>
                  ) : (
                    seg.text
                  )}
                  {i < hero.title.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            {/* Bajada + CTAs */}
            <div className="flex flex-col gap-8 lg:col-span-6">
              <p data-hero-dim className="max-w-xl text-base leading-relaxed text-malva md:text-lg">
                {hero.description}
              </p>
              <div data-hero-fade className="flex flex-wrap items-center gap-4">
                <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
                <a
                  href={hero.secondaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-full px-2 py-3 text-sm font-medium text-blanco-roto"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_1px]">
                    {hero.secondaryCta.label}
                  </span>
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Mini-card de caso + prueba social */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch lg:col-span-6 lg:justify-end">
              <a
                data-hero-fade
                href={hero.featuredProject.href}
                className="card-glow group flex min-w-[240px] flex-col justify-between gap-6 p-5 backdrop-blur-md"
              >
                <span className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.12em] text-malva">
                  {hero.featuredProject.label}
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-blanco-roto transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-4xl font-medium tracking-[-0.04em] text-blanco-roto">
                    {hero.featuredProject.name}
                  </span>
                  <span className="text-sm text-malva">
                    {hero.featuredProject.detail}
                  </span>
                </span>
              </a>

              <div data-hero-fade className="card-glow flex min-w-[240px] flex-col justify-between gap-6 p-5 backdrop-blur-md">
                <ul className="flex -space-x-2" aria-label={avatarsLabel}>
                  {hero.socialProof.avatars.map((initials, i) => (
                    <li
                      key={initials}
                      className="grid h-10 w-10 place-items-center rounded-full border-2 border-negro text-xs font-semibold text-blanco-roto"
                      style={{
                        background: `linear-gradient(135deg, ${["#a51052", "#3a1530", "#e0357f", "#6b2450"][i % 4]}, #1a0915)`,
                      }}
                    >
                      <span aria-hidden="true">{initials}</span>
                    </li>
                  ))}
                </ul>
                <p className="flex flex-col gap-1">
                  <span className="text-4xl font-medium tracking-[-0.04em] text-blanco-roto">{hero.socialProof.value}</span>
                  <span className="text-sm text-malva">{hero.socialProof.label}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div data-hero-fade className="pointer-events-none absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 xl:block">
          <span className="flex flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-malva">
            {hero.scrollHint}
            <span className="block h-10 w-px overflow-hidden bg-white/15">
              <span className="block h-1/2 w-full animate-[scroll-hint_1.8s_ease-in-out_infinite] bg-magenta-claro" />
            </span>
          </span>
        </div>
      </div>

      {/* Capa que oscurece el hero durante la cortina */}
      <div data-hero-shade aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] bg-negro opacity-0" />
    </section>
  );
}
