import { cn } from "@/lib/utils";

/**
 * Logo de Cimbra Studio: un arco (la cimbra que sostiene la obra) + el nombre.
 * Es SVG inline: no pesa nada y hereda el color del texto.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-7 w-7", className)} fill="none">
      <path d="M4 27V17a12 12 0 0 1 24 0v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M10 27V18a6 6 0 0 1 12 0v9" stroke="#a51052" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M2 27.5h28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-semibold tracking-[-0.02em]", className)}>
      <LogoMark />
      <span className="whitespace-nowrap text-[1.2rem] leading-none">
        Cimbra <span className="font-normal text-malva">Studio</span>
      </span>
    </span>
  );
}
