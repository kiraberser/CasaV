import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Grupo Constructor Heyna · Maquinaria lista. Obra que avanza.";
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
          padding: "60px 80px",
          background: "linear-gradient(135deg, #FF3D00 0%, #D63400 50%, #0F172A 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Hazard stripe top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background: "repeating-linear-gradient(135deg, #000 0px, #000 10px, #FF3D00 10px, #FF3D00 20px)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            División · Maquinaria Pesada
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            Grupo Constructor Heyna
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 300,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.2,
            }}
          >
            Maquinaria lista. Obra que avanza.
          </div>
          <div
            style={{
              marginTop: "8px",
              fontSize: "18px",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "600px",
              lineHeight: 1.5,
            }}
          >
            Renta de maquinaria pesada y equipo menor para obra civil en Martínez de la Torre, Veracruz.
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "48px", marginTop: "40px" }}>
          {[
            { n: "20+", l: "Obras servidas" },
            { n: "24h", l: "Respuesta" },
            { n: "8", l: "Equipos en flota" },
          ].map((s) => (
            <div key={s.n} style={{ display: "flex", flexDirection: "column", borderLeft: "3px solid rgba(255,255,255,0.3)", paddingLeft: "16px" }}>
              <div style={{ fontSize: "36px", fontWeight: 800, color: "#FFFFFF" }}>{s.n}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.2em" }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Road divider bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ height: "6px", background: "#4B5563", display: "flex" }} />
          <div style={{ height: "3px", background: "repeating-linear-gradient(90deg, #9CA3AF 0px, #9CA3AF 20px, transparent 20px, transparent 40px)", display: "flex" }} />
          <div style={{ height: "6px", background: "#4B5563", display: "flex" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
