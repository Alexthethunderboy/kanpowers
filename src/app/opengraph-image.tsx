import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kan Powers Ventures — reliable property maintenance across Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function asDataUrl(buffer: Buffer) {
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

export default async function OpenGraphImage() {
  const [icon, wordmark, technician] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/kan-powers-ventures-icon-web.png")),
    readFile(join(process.cwd(), "public/brand/kan-powers-ventures-wordmark-web.png")),
    readFile(join(process.cwd(), "public/images/kpms-electrical-maintenance-v2.png")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#071f38",
        color: "#fffdf8",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: 770,
          height: "100%",
          padding: "50px 54px 46px 64px",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 335,
            height: 76,
            padding: "12px 18px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "#f7f3ea",
            borderRadius: 12,
          }}
        >
          <img src={asDataUrl(icon)} alt="" width={55} height={43} style={{ objectFit: "contain" }} />
          <div style={{ width: 1, height: 40, display: "flex", background: "#d9d1c2" }} />
          <img src={asDataUrl(wordmark)} alt="" width={222} height={41} style={{ objectFit: "contain" }} />
        </div>

        <div style={{ marginTop: 54, display: "flex", alignItems: "center", color: "#efac32" }}>
          <div style={{ width: 42, height: 4, display: "flex", marginRight: 14, background: "#efac32" }} />
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 3 }}>
            PROPERTY CARE ACROSS NIGERIA
          </div>
        </div>

        <div
          style={{
            maxWidth: 650,
            marginTop: 24,
            display: "flex",
            flexDirection: "column",
            fontSize: 61,
            lineHeight: 1.02,
            fontWeight: 900,
            letterSpacing: -2,
          }}
        >
          <div style={{ display: "flex" }}>Care that keeps life</div>
          <div style={{ display: "flex", color: "#efac32" }}>&amp; business moving.</div>
        </div>

        <div
          style={{
            maxWidth: 620,
            marginTop: 24,
            display: "flex",
            color: "#c5d0d9",
            fontSize: 21,
            lineHeight: 1.45,
          }}
        >
          Reliable repairs, preventive maintenance and facility support for the places where
          people live and work.
        </div>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          {["Electrical", "Plumbing", "HVAC", "Generators"].map((service) => (
            <div
              key={service}
              style={{
                padding: "8px 13px",
                display: "flex",
                border: "1px solid #446079",
                borderRadius: 999,
                color: "#d9e0e6",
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
              "linear-gradient(90deg, #071f38 0%, rgba(7,31,56,.28) 28%, rgba(7,31,56,.04) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: 215,
            height: 92,
            padding: "22px 24px",
            display: "flex",
            flexDirection: "column",
            background: "#efac32",
            color: "#071f38",
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>FIRST INSPECTION</div>
          <div style={{ marginTop: 4, fontSize: 28, fontWeight: 900 }}>FREE</div>
        </div>
      </div>
    </div>,
    size,
  );
}
