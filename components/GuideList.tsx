import type { CSSProperties } from "react";
import { guides } from "@/content/guides";

export function GuideList({ heading: H = "h3", except }: { heading?: "h2" | "h3"; except?: string }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {guides.filter((g) => g.slug !== except).map((g, i) => (
        <li key={g.slug} data-fx="in" style={{ "--d": i } as CSSProperties}>
          <a href={`/guias/${g.slug}`} className="group flex h-full flex-col rounded-[1.5rem] bg-white p-7 ring-1 ring-linea transition-shadow hover:ring-2 hover:ring-magenta">
            <span className="font-medium text-magenta">{g.topic}</span>
            <H className="mt-3 text-sub group-hover:underline">{g.title}</H>
            <span className="mt-3 leading-relaxed text-malva">{g.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
