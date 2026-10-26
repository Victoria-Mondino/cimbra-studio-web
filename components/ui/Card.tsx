"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Etiqueta HTML semántica: article para proyectos y testimonios, li para listas */
  as?: ElementType;
  /** Variante clara para secciones con fondo blanco roto */
  tone?: "dark" | "light";
  [key: `data-${string}`]: string | boolean | undefined;
};

/**
 * Card con borde de 1px semitransparente, degradé sutil y un brillo de borde
 * que sigue al mouse. El efecto vive en CSS (.card-glow) y acá solo actualizamos
 * dos variables (--mx, --my) sin re-renderizar React.
 */
export function Card({ children, className, as: Tag = "div", tone = "dark", ...rest }: CardProps) {
  const ref = useRef<HTMLElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
    ref.current.style.setProperty("--glow-opacity", "1");
  };
  const onPointerLeave = () => ref.current?.style.setProperty("--glow-opacity", "0");

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("card-glow", tone === "light" && "card-glow--light", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
