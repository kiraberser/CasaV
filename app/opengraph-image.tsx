import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Casa Vázquez · Pinturas, Maquinaria y Ferretería";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #F0F0EE 0%, #FFFFFF 50%, #F0F0EE 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#1A1A1A",
              letterSpacing: "-0.02em",
              textAlign: "center",
            }}
          >
            Grupo Casa Vázquez
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 400,
              color: "#1B7A3D",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Pinturas · Maquinaria · Ferretería
          </div>
          <div
            style={{
              marginTop: "16px",
              fontSize: "20px",
              color: "#666",
              maxWidth: "700px",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            Soluciones integrales para construir y crecer en Martínez de la Torre, Veracruz.
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            right: "0",
            height: "6px",
            background: "linear-gradient(90deg, #1B7A3D, #E30613, #FF3D00, #FFD500)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
