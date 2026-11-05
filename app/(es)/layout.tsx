import type { ReactNode } from "react";
import { getDictionary } from "@/content";
import { buildRootMetadata, viewport as baseViewport } from "@/lib/metadata";
import { RootShell } from "@/components/layout/RootShell";

/** Layout raíz de la versión en español (/, /privacidad, /cookies) */
export const metadata = buildRootMetadata(getDictionary("es"));
export const viewport = baseViewport;

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="es">{children}</RootShell>;
}
