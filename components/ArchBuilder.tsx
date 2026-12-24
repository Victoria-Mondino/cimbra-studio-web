import type { CSSProperties } from "react";
import Image from "next/image";
import { shot } from "@/content/config";
import type { Dictionary } from "@/content/types";

const C = { x: 300, y: 300 };
const R = { in: 172, out: 262 };
/** Orden en que se colocan las piedras: desde los costados hasta la clave, arriba */
const order = [0, 6, 1, 5, 2, 4, 3];
const colors = ["#f3b6d3", "#c99a55", "#8a3d1c", "#a51052", "#2f6fd0", "#b85a72", "#2f5246"];

const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(C.x - r * Math.cos(a)).toFixed(1)} ${(C.y - r * Math.sin(a)).toFixed(1)}`;
};

function stone(i: number) {
  const step = 180 / 7;
  const from = i * step + 0.7;
  const to = (i + 1) * step - 0.7;
  return `M${at(R.in, from)}A${R.in} ${R.in} 0 0 1 ${at(R.in, to)}L${at(R.out, to)}A${R.out} ${R.out} 0 0 0 ${at(R.out, from)}Z`;
}

/** Escena fija: un arco se arma con el scroll y cada piedra explica una parte del sitio. */
export function ArchBuilder({ t }: { t: Dictionary["build"] }) {
  return (
    <section aria-labelledby="construir-t" className="obra bg-rosa" data-fx="pin">
      <div className="obra-escena">
        <div className="wrap grid items-center gap-x-16 gap-y-5 lg:grid-cols-2">
          <div className="obra-intro">
            <h2 id="construir-t" className="text-titulo">{t.title}</h2>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-malva lg:text-lg">{t.text}</p>
          </div>
          <div className="obra-arco relative mx-auto w-full" aria-hidden="true">
            <div className="obra-sitio">
              <Image src={shot("namy", "celular")} alt="" fill sizes="(min-width: 1024px) 340px, 200px" className="object-cover object-top" />
            </div>
            <svg viewBox="0 0 600 500" className="relative block w-full overflow-visible" fill="none">
              {/* La cimbra: el molde que sostiene el arco mientras se arma */}
              <g className="obra-molde" stroke="#a51052" strokeWidth="5" strokeLinecap="round">
                <path d={`M${at(160, 0)}A160 160 0 0 1 ${at(160, 180)}M140 300H460M300 300V142M300 300L187 187M300 300L413 187M156 300V484M444 300V484M156 484L300 300L444 484`} />
              </g>
              <path d="M38 303H128V484H38ZM472 303H562V484H472Z" fill="#1e0f1a" />
              <path d="M0 490H600" stroke="#1e0f1a" strokeWidth="12" />
              {order.map((pos, i) => {
                const a = ((pos + 0.5) * Math.PI) / 7;
                return <path key={pos} d={stone(pos)} fill={colors[pos]} className="piedra" style={{ "--i": i, "--dx": `${(-Math.cos(a) * 130).toFixed(0)}px`, "--dy": `${(-Math.sin(a) * 130).toFixed(0)}px` } as CSSProperties} />;
              })}
            </svg>
          </div>
          <ol className="obra-pasos">
            {t.steps.map((s, i) => (
              <li key={s.title} style={{ "--i": i } as CSSProperties}>
                <h3 className="text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] leading-tight tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed text-malva lg:text-lg">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
