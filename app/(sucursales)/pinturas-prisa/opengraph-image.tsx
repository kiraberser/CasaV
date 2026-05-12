import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pinturas Prisa · Color que dura. Acabados que se notan.";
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
          background: "linear-gradient(135deg, #15366B 0%, #0E2451 50%, #091A3A 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Paint drip decorations */}
        <div style={{ position: "absolute", top: 0, left: "15%", width: "12px", height: "120px", background: "linear-gradient(to bottom, #E30613, transparent)", borderRadius: "0 0 6px 6px", display: "flex" }} />
        <div style={{ position: "absolute", top: 0, left: "35%", width: "8px", height: "80px", background: "linear-gradient(to bottom, #F39200, transparent)", borderRadius: "0 0 4px 4px", display: "flex" }} />
        <div style={{ position: "absolute", top: 0, left: "65%", width: "10px", height: "100px", background: "linear-gradient(to bottom, #FFB81C, transparent)", borderRadius: "0 0 5px 5px", display: "flex" }} />
        <div style={{ position: "absolute", top: 0, right: "20%", width: "8px", height: "70px", background: "linear-gradient(to bottom, #F25C3D, transparent)", borderRadius: "0 0 4px 4px", display: "flex" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#F39200",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            División · Pinturas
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
            Pinturas Prisa
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 300,
              color: "#F39200",
              lineHeight: 1.2,
            }}
          >
            Color que dura. Acabados que se notan.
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
            Distribución de pinturas, impermeabilizantes y acabados profesionales en Martínez de la Torre, Veracruz.
          </div>
        </div>

        {/* Color swatches */}
        <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
          {["#E30613", "#F25C3D", "#F39200", "#FFB81C", "#FFFFFF"].map((c) => (
            <div key={c} style={{ width: "40px", height: "40px", borderRadius: "50%", background: c, border: "2px solid rgba(255,255,255,0.3)", display: "flex" }} />
          ))}
        </div>

        {/* Tricolor bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "6px", background: "linear-gradient(90deg, #E30613 0%, #F25C3D 25%, #F39200 50%, #FFB81C 75%, #FFFFFF 100%)", display: "flex" }} />
      </div>
    ),
    { ...size }
  );
}
