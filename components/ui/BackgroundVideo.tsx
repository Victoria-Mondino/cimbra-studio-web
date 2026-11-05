"use client";

import { useEffect, useRef } from "react";
import type { MediaAsset } from "@/content/config";
import { cn } from "@/lib/utils";

type BackgroundVideoProps = {
  media: MediaAsset;
  className?: string;
  /** true solo en el hero: el resto usa preload="none" y carga al acercarse */
  priority?: boolean;
};

/**
 * Video decorativo en loop (renders 3D).
 * - muted + playsInline + loop: autoplay permitido en mobile.
 * - Fuera del hero: preload="none" y se reproduce recién cuando entra en pantalla.
 * - Con reduced-motion: se queda en el poster (no se reproduce).
 * 👉 Los archivos se definen en /content/config.ts (media).
 */
export function BackgroundVideo({ media, className, priority = false }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return;
    }
    // Play/pause según visibilidad: ahorra batería y CPU
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (video.preload === "none") {
            video.preload = "auto";
            video.load();
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={cn("h-full w-full object-cover", className)}
      poster={media.poster}
      muted
      loop
      playsInline
      autoPlay={priority}
      preload={priority ? "auto" : "none"}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src={media.webm} type="video/webm" />
      <source src={media.mp4} type="video/mp4" />
    </video>
  );
}
