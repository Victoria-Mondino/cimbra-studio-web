import { ImageResponse } from "next/og";
import type { RichTitle } from "@/content/types";

/** Tamaño estándar de imagen Open Graph */
export const ogSize = { width: 1200, height: 630 };

/**
 * Dibuja la imagen Open Graph (1200×630) que se ve al compartir el sitio
 * en WhatsApp, LinkedIn, X, Slack, etc. Se genera en el build.
 */
export function renderOgImage(title: RichTitle, tagline: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#f7f7f7",
          background:
            "radial-gradient(circle at 85% 20%, rgba(165,16,82,0.85) 0%, rgba(58,21,48,0.9) 30%, #000 65%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <path d="M12 50V34a20 20 0 0 1 40 0v16" stroke="#f7f7f7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M22 50V35a10 10 0 0 1 20 0v15" stroke="#e0357f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M8 51h48" stroke="#f7f7f7" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -1 }}>
            Cimbra <span style={{ color: "#9B8592", marginLeft: 10 }}>Studio</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000, display: "flex", flexWrap: "wrap" }}>
            {title.map((seg, i) => (
              <span key={i} style={{ color: seg.accent ? "#e0357f" : "#f7f7f7", marginRight: 18 }}>
                {seg.text}
              </span>
            ))}
          </div>
          <div style={{ fontSize: 28, color: "#c9b8c2" }}>{tagline}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
