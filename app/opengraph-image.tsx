import { ImageResponse } from "next/og";

export const alt = "Adrián Batista Beringer — software developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#101317",
        color: "#E9EDF0",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ color: "#B6F36A", fontSize: 96 }}>λ</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 64, fontWeight: 700 }}>Adrián Batista Beringer</div>
        <div style={{ fontSize: 30, color: "#B6F36A" }}>Software developer</div>
      </div>
    </div>,
    size,
  );
}
