"use client";

import { useRef, type MouseEventHandler, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline";
type Size = "sm" | "md";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Efecto magnético (solo desktop con mouse) */
  magnetic?: boolean;
};

type LinkProps = BaseProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  type?: never;
  disabled?: never;
};

type ButtonProps = BaseProps & {
  href?: never;
  type?: "button" | "submit";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

const variants: Record<Variant, { base: string; circle: string }> = {
  primary: {
    base: "bg-magenta text-blanco-roto hover:bg-[#b8145d]",
    circle: "bg-blanco-roto text-magenta",
  },
  light: {
    base: "bg-blanco-roto text-negro hover:bg-white",
    circle: "bg-magenta text-blanco-roto",
  },
  outline: {
    base: "border border-current/25 bg-transparent hover:border-current/60",
    circle: "bg-magenta text-blanco-roto",
  },
};

const sizes: Record<Size, { base: string; circle: string; icon: number }> = {
  sm: { base: "gap-2.5 py-1 pl-4 pr-1 text-sm", circle: "h-8 w-8", icon: 15 },
  md: { base: "gap-3.5 py-1.5 pl-6 pr-1.5 text-[0.95rem]", circle: "h-11 w-11", icon: 18 },
};

/**
 * Botón tipo pastilla: texto + círculo con flecha →.
 * En hover la flecha sale por la derecha y entra una nueva desde la izquierda.
 * Renderiza <a> si recibe href, o <button> si no.
 */
export function Button(props: LinkProps | ButtonProps) {
  const { children, variant = "primary", size = "md", className, magnetic = true } = props;
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  // Efecto magnético: el botón (y su texto, un poco más) siguen al mouse
  useGSAP(
    () => {
      if (!magnetic) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.finePointer, () => {
        const el = ref.current;
        if (!el) return;
        const label = el.querySelector("[data-btn-label]");
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
        const lxTo = label ? gsap.quickTo(label, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }) : null;

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          xTo(x * 0.25);
          yTo(y * 0.35);
          lxTo?.(x * 0.08);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
          lxTo?.(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [magnetic] },
  );

  const classes = cn(
    "group relative inline-flex select-none items-center justify-between rounded-full font-medium tracking-[-0.01em]",
    "transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant].base,
    sizes[size].base,
    className,
  );

  const inner = (
    <>
      <span data-btn-label className="relative whitespace-nowrap">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-full",
          variants[variant].circle,
          sizes[size].circle,
        )}
      >
        <ArrowRight
          size={sizes[size].icon}
          className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[180%] group-focus-visible:translate-x-[180%]"
        />
        <ArrowRight
          size={sizes[size].icon}
          className="absolute -translate-x-[180%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
        />
      </span>
    </>
  );

  if (props.href !== undefined) {
    return (
      <a ref={ref} href={props.href} onClick={props.onClick} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button ref={ref} type={props.type ?? "button"} onClick={props.onClick} disabled={props.disabled} className={classes}>
      {inner}
    </button>
  );
}
