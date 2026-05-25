import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1B7A3D",
          borderRadius: 14,
          fontFamily: "sans-serif",
          fontWeight: 800,
          fontSize: 30,
          color: "#FFFFFF",
          letterSpacing: "-0.02em",
        }}
      >
        CV
      </div>
    ),
    { ...size }
  );
}
