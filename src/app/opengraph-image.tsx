import { ImageResponse } from "next/og";

export const alt = "Tina Lambert, Full Stack Software Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07080a",
          color: "#f3eee6",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#d4b483",
          }}
        >
          <span>San Diego</span>
          <span>T3 Security Clearance</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -4, lineHeight: 0.9 }}>
            TINA
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 0.9,
              color: "#ff4d2e",
            }}
          >
            LAMBERT
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#cfc6b8" }}>
          Full Stack Software Developer
        </div>
      </div>
    ),
    size,
  );
}
