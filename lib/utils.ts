import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge necesita conocer los tamaños tipográficos propios del @theme
 * (text-display, text-h2…); si no, los confunde con colores y los descarta.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ["display", "h2", "h3", "metric"] },
  },
});

/** Combina clases condicionales y resuelve conflictos de Tailwind (ej: "px-4" vs "px-6"). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Convierte un string en un id apto para anclas y aria (sin tildes ni espacios). */
export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Texto plano de un título enriquecido (para aria-label, schema, etc.). */
export function plainText(segments: ReadonlyArray<{ text: string }>) {
  return segments.map((s) => s.text).join(" ");
}

/** Devuelve una función que se ejecuta recién cuando dejan de llamarla por `wait` ms. */
export function debounce<T extends unknown[]>(fn: (...args: T) => void, wait = 200) {
  let t: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: T) => {
    if (t) clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => t && clearTimeout(t);
  return debounced;
}
