import { ImageResponse } from "next/og";

export const alt = "Kan Powers Maintenance Services — reliable property maintenance across Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#20231f", color: "#fffdf8", fontFamily: "Arial, sans-serif" }}>
      <div style={{ position: "absolute", right: -120, top: -220, width: 630, height: 630, borderRadius: "50%", background: "#2c302b", border: "90px solid #292d28" }} />
      <div style={{ position: "absolute", right: 120, bottom: 0, width: 24, height: 360, background: "#e8a126", transform: "skewX(-18deg)" }} />
      <div style={{ width: "100%", padding: "66px 76px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 66, height: 66, display: "flex", alignItems: "center", justifyContent: "center", background: "#e8a126", color: "#20231f", borderRadius: "14px 4px 14px 4px", fontSize: 38, fontWeight: 900 }}>K</div>
          <div style={{ marginLeft: 20, display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 27, fontWeight: 900, letterSpacing: 3 }}>KAN POWERS</div>
            <div style={{ marginTop: 4, color: "#b8bdb7", fontSize: 14, letterSpacing: 4 }}>MAINTENANCE SERVICES</div>
          </div>
        </div>
        <div style={{ maxWidth: 820, display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#e8a126", fontSize: 18, fontWeight: 800, letterSpacing: 3 }}>SERVING CLIENTS ACROSS NIGERIA</div>
          <div style={{ marginTop: 18, fontSize: 64, lineHeight: 1.03, fontWeight: 900, letterSpacing: -2 }}>Property care that keeps life and business moving.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", color: "#cfd3cd", fontSize: 20 }}>
          <div style={{ width: 38, height: 4, marginRight: 15, background: "#e8a126" }} />
          Reliable maintenance · Professional service · Lasting results
        </div>
      </div>
    </div>,
    size,
  );
}
