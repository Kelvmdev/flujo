import { ImageResponse } from "next/og";

// Imagen que se ve al compartir el enlace de Flujo (WhatsApp, redes).
// Next la genera en build y la enlaza sola gracias a la convención del nombre.
export const alt = "Flujo — Tu trabajo, en movimiento";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          background: "#0f1722",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* El logotipo: cuadro teal-oscuro con la "F" teal (como el navbar). */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 132,
              height: 132,
              borderRadius: 28,
              background: "#1c3a38",
              color: "#2dd4bf",
              fontSize: 84,
              fontWeight: 700,
            }}
          >
            F
          </div>
          <div
            style={{
              display: "flex",
              color: "#e2e8f0",
              fontSize: 96,
              fontWeight: 700,
            }}
          >
            Flujo
          </div>
        </div>
        <div style={{ display: "flex", color: "#8595a8", fontSize: 40 }}>
          Tu trabajo, en movimiento.
        </div>
      </div>
    ),
    { ...size }
  );
}
