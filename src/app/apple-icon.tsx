import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#20231f", color: "#e8a126", fontSize: 112, fontWeight: 900, fontFamily: "Arial, sans-serif" }}>K</div>,
    size,
  );
}
