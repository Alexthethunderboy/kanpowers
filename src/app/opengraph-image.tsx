import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Kan Powers Property Maintenance Agency — multi-trade technical maintenance in Uyo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function asDataUrl(buffer: Buffer) {
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const [icon, technician] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/kan-powers-ventures-icon-web.png")),
    readFile(join(process.cwd(), "public/images/kpms-electrical-maintenance-v3.jpg")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#0B2545",
        color: "#FFFFFF",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: 770,
          height: "100%",
          padding: "48px 54px 46px 64px",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 68,
              height: 58,
              padding: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#FFFFFF",
              borderRadius: 6,
            }}
          >
            <img src={asDataUrl(icon)} alt="" width={50} height={39} style={{ objectFit: "contain" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: 1 }}>KAN POWERS</div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#D4A017", letterSpacing: 2 }}>
              PROPERTY MAINTENANCE AGENCY · RC 9633953
            </div>
          </div>
        </div>

        <div style={{ marginTop: 46, display: "flex", alignItems: "center", color: "#D4A017" }}>
          <div style={{ width: 38, height: 4, display: "flex", marginRight: 14, background: "#D4A017" }} />
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: 2.5 }}>
            UYO, AKWA IBOM STATE · NIGERIA
          </div>
        </div>

        <div
          style={{
            maxWidth: 650,
            marginTop: 22,
            display: "flex",
            flexDirection: "column",
            fontSize: 56,
            lineHeight: 1.05,
            fontWeight: 900,
            letterSpacing: -1.5,
          }}
        >
          <div style={{ display: "flex" }}>Multi-trade technical</div>
          <div style={{ display: "flex", color: "#D4A017" }}>&amp; facility maintenance.</div>
        </div>

        <div
          style={{
            maxWidth: 620,
            marginTop: 22,
            display: "flex",
            color: "#D1DBE6",
            fontSize: 20,
            lineHeight: 1.45,
          }}
        >
          Electrical, generators, solar &amp; inverters, HVAC, metal fabrication, and 3/6/12-month
          maintenance contracts.
        </div>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          {["Electrical", "Generators", "Solar", "HVAC", "Fabrication"].map((service) => (
            <div
              key={service}
              style={{
                padding: "8px 13px",
                display: "flex",
                border: "1px solid rgba(212, 160, 23, 0.5)",
                color: "#FFFFFF",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {service}
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: 430, height: "100%", display: "flex", position: "relative" }}>
        <img
          src={asDataUrl(technician)}
          alt=""
          width={430}
          height={630}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "53% center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(90deg, #0B2545 0%, rgba(11,37,69,.3) 30%, rgba(11,37,69,.05) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 230,
            height: 92,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            background: "#D4A017",
            color: "#0B2545",
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>INITIAL INSPECTION</div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 900 }}>FREE</div>
        </div>
      </div>
    </div>,
    size,
  );
}
