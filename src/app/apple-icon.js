import { ImageResponse } from "next/og";

// Icono para iOS (pantalla de inicio): 180×180, porque iOS no usa el SVG/icon.js.
// Misma identidad que icon.js: "F" teal sobre el azul medianoche. iOS aplica
// sus propias esquinas redondeadas, así que el fondo va cuadrado y completo.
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
          background: "#0f1722",
          color: "#2dd4bf",
          fontSize: 120,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { ...size }
  );
}
