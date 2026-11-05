import type { ReactNode } from "react";
import { getDictionary } from "@/content";
import { buildRootMetadata, viewport as baseViewport } from "@/lib/metadata";
import { RootShell } from "@/components/layout/RootShell";

/** Layout raíz de la versión en inglés (/en, /en/privacy, /en/cookies) */
export const metadata = buildRootMetadata(getDictionary("en"));
export const viewport = baseViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
