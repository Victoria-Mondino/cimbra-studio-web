import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="bg-ciruela-gradient grain grid min-h-svh place-items-center">
      <div className="container-x relative z-[2] flex flex-col items-start gap-8 py-40">
        <p className="eyebrow text-malva">Error 404</p>
        <h1 className="text-h2 font-medium">
          Esta página no está <span className="text-magenta-claro">en obra</span>
        </h1>
        <p className="max-w-md text-malva">Puede que el link esté roto o que la página se haya movido.</p>
        <Button href="/">Volver al inicio</Button>
      </div>
    </main>
  );
}
