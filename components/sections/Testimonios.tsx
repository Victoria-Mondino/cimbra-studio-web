"use client";

import { useRef } from "react";
import { Quote } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Card } from "@/components/ui/Card";

/** Iniciales para el avatar (sin fotos con copyright) */
const initials = (name: string) =>
  name
    .replace(/^(Dr\.|Dra\.)\s*/i, "")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");

/**
 * TESTIMONIOS
 * - Desktop: sección pinneada y las cards se desplazan en X ligadas al scroll vertical (scrub: 1).
 * - Mobile y reduced-motion: carrusel nativo swipeable con scroll-snap (sin pin).
 */
type TestimoniosProps = {
  testimonialsSection: Dictionary["testimonialsSection"];
  testimonials: Dictionary["testimonials"];
  regionLabel: string;
};

export function Testimonios({ testimonialsSection, testimonials, regionLabel }: TestimoniosProps) {
  const root = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const scroller = scrollerRef.current;
        const track = trackRef.current;
        if (!scroller || !track) return;

        // En desktop el desplazamiento lo maneja GSAP, no el scroll nativo
        gsap.set(scroller, { overflow: "visible" });
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Barra de progreso del recorrido horizontal
        gsap.fromTo(
          "[data-testimonial-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true },
          },
        );
      });

      // Mobile: entrada simple de las cards
      mm.add(MQ.mobile, () => {
        gsap.from("[data-testimonial]", {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: trackRef.current, start: "top 85%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const titleId = `${testimonialsSection.id}-titulo`;

  return (
    <section
      ref={root}
      id={testimonialsSection.id}
      aria-labelledby={titleId}
      className="grain relative z-10 overflow-clip bg-negro"
    >
      <div className="relative z-[2] flex min-h-svh flex-col justify-center gap-12 py-24 md:gap-16 md:py-28">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle id={titleId} eyebrow={testimonialsSection.eyebrow} title={testimonialsSection.title} />
          <div className="hidden w-48 flex-col gap-3 md:flex">
            <p className="text-sm text-malva">{testimonialsSection.hint}</p>
            <span className="block h-px w-full bg-white/15">
              <span data-testimonial-progress className="block h-full w-full origin-left bg-magenta-claro" />
            </span>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="no-scrollbar snap-x snap-mandatory overflow-x-auto"
          role="region"
          aria-label={regionLabel}
          tabIndex={0}
        >
          <ul
            ref={trackRef}
            className="flex w-max gap-4 px-[clamp(1.25rem,0.6rem+2.6vw,3.5rem)] md:gap-6"
          >
            {testimonials.map((t) => (
              <li key={t.id} data-testimonial className="w-[84vw] shrink-0 snap-center sm:w-[60vw] md:w-[440px] xl:w-[480px]">
                <Card as="article" className="flex h-full flex-col justify-between gap-12 p-7 md:p-9">
                  <div className="relative z-[1] flex flex-col gap-6">
                    <Quote size={28} aria-hidden="true" className="text-magenta-claro" />
                    <blockquote className="text-lg leading-snug tracking-[-0.01em] text-blanco-roto md:text-xl">
                      <p>“{t.quote}”</p>
                    </blockquote>
                  </div>
                  <footer className="relative z-[1] flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-magenta to-ciruela text-sm font-semibold text-blanco-roto"
                    >
                      {initials(t.name)}
                    </span>
                    <span className="flex flex-col">
                      <cite className="font-medium not-italic text-blanco-roto">{t.name}</cite>
                      <span className="text-sm text-malva">
                        {t.role} · {t.company}, {t.location}
                      </span>
                    </span>
                  </footer>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
