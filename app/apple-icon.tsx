import { ImageResponse } from "next/og";

/** Ícono para iOS (180×180) generado en el build */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3A1530 0%, #000 70%)",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M12 50V34a20 20 0 0 1 40 0v16" stroke="#f7f7f7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M22 50V35a10 10 0 0 1 20 0v15" stroke="#e0357f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M8 51h48" stroke="#f7f7f7" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
