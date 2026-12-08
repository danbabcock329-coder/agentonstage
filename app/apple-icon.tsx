import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#08090e" }}>
        <div style={{ width: 140, height: 140, borderRadius: 32, backgroundColor: "#141924", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 64, height: 36, backgroundColor: "#ffb020", display: "flex", marginBottom: 18 }} />
          <div style={{ width: 72, height: 8, backgroundColor: "#67e3ff", marginTop: 16, display: "flex" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
