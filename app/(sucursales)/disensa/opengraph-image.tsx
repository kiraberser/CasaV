import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Disensa · Todo lo que necesitas para construir.";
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
          background: "linear-gradient(135deg, #E63946 0%, #C2293A 50%, #1A1A2E 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Measure tape top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background: "repeating-linear-gradient(90deg, #FFD500 0px, #FFD500 30px, #E6BF00 30px, #E6BF00 32px)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#FFD500",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            División · Materiales
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            Disensa
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 400,
              color: "#FFD500",
              lineHeight: 1.2,
            }}
          >
            todo lo que necesitas para construir.
          </div>
          <div
            style={{
              marginTop: "8px",
              fontSize: "18px",
              color: "rgba(255,255,255,0.7)",
              maxWidth: "600px",
              lineHeight: 1.5,
            }}
          >
            Ferretería profesional y centro de materiales para construcción en Martínez de la Torre, Veracruz.
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "48px", marginTop: "40px" }}>
          {[
            { n: "500+", l: "Productos" },
            { n: "24h", l: "Entrega" },
            { n: "100%", l: "Calidad Holcim" },
          ].map((s) => (
            <div key={s.n} style={{ display: "flex", flexDirection: "column", borderLeft: "3px solid rgba(255,213,0,0.4)", paddingLeft: "16px" }}>
              <div style={{ fontSize: "36px", fontWeight: 900, color: "#FFFFFF" }}>{s.n}</div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.2em" }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Yellow bar bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ height: "6px", background: "#FFD500", display: "flex" }} />
          <div style={{ height: "3px", background: "#F9C80E", display: "flex" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
