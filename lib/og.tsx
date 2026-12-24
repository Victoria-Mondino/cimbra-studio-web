import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
const arches = [["#f3b6d3", 210], ["#c99a55", 260], ["#8a3d1c", 300], ["#2f6fd0", 300], ["#b85a72", 260], ["#2f5246", 210]] as const;

/** Imagen que se ve al compartir el sitio en WhatsApp, Instagram, Facebook, etc. */
export function renderOgImage(title: string, tagline: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff", color: "#1e0f1a", padding: "52px 64px 0" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
            <div style={{ display: "flex" }}>Cimbra Studio</div>
            <div style={{ display: "flex", color: "#a51052" }}>{tagline}</div>
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 74, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, borderBottom: "14px solid #1e0f1a" }}>
          {arches.map(([c, h]) => <div key={c} style={{ display: "flex", flex: 1, height: h * 0.92, background: c, borderRadius: "90px 90px 0 0" }} />)}
        </div>
      </div>
    ),
    ogSize,
  );
}
