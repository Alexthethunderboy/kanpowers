// Generates every flyer and ad as standalone HTML from one template.
// Usage: node campaign/src/build.mjs   (then campaign/src/render.sh to export PNG/PDF)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const icon = (name, stroke = 2.25) =>
  `<span class="ico">${renderToStaticMarkup(createElement(L[name], { strokeWidth: stroke }))}</span>`;
const qr = (ref) => readFileSync(join(root, "assets/qr", `${ref}.svg`), "utf8");

const IMG = {
  field: "../../public/images/kpms-field-inspection-v3.jpg",
  panel: "../../public/images/kpms-electrical-maintenance-v3.jpg",
};
const ICON_SRC = "../../public/brand/kan-powers-ventures-icon-web.png";
const PHONE = "0903 364 3351";
const WHATSAPP = "0904 404 7895";

const page = (title, format, kind, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Open+Sans:wght@500;600;700&display=block" rel="stylesheet" />
<link rel="stylesheet" href="../src/styles.css" />
<script>
  // ?print renders the A5 print master; default is the 4:5 social size.
  if (location.search.includes("print")) document.documentElement.dataset.print = "1";
</script>
</head>
<body>
<div class="art ${kind} ${format}" id="art">
${body}
</div>
<script>
  const art = document.getElementById("art");
  if (document.documentElement.dataset.print) {
    art.classList.replace("f-4x5", "f-a5");
    const s = document.createElement("style");
    s.textContent = "@page { size: 154mm 216mm; margin: 0 }";
    document.head.append(s);
  }
</script>
</body>
</html>
`;

const lockup = `<div class="lockup">
  <div class="tile chamfer"><img src="${ICON_SRC}" alt="Kan Powers" /></div>
  <div><div class="name">KAN POWERS</div><div class="sub">Property Maintenance Agency</div></div>
</div>`;

const hero = ({ img, pos = "center", zoom = 1, eyebrow, headline, lede, badge = true, extra = "", slash = "" }) => `
<section class="hero">
  <img class="bg" src="${img}" alt="" style="object-position:${pos};transform:scale(${zoom});transform-origin:${pos}" />
  <div class="shade"></div>
  ${slash}
  <div class="topbar">${lockup}${badge ? `<div class="badge chamfer">Free<b>Inspection</b></div>` : ""}</div>
  <div class="hero-copy">
    <div class="eyebrow">${eyebrow}</div>
    <h1 class="headline">${headline}</h1>
    ${lede ? `<p class="lede">${lede}</p>` : ""}
    ${extra}
  </div>
  <span class="img-note">Representative image</span>
</section>`;

const ctaBar = (ref, ask = "Book your free inspection", line = "Itemized quote before any work begins. Uyo &amp; Akwa Ibom.") => `
<section class="cta">
  <div class="ask">
    <strong>${ask}</strong>
    <span>${line}</span>
    <div class="nums">
      <div class="num">${icon("MessageCircle")}<div><small>WhatsApp</small>${WHATSAPP}</div></div>
      <div class="num">${icon("Phone")}<div><small>Call</small>${PHONE}</div></div>
    </div>
  </div>
  <div class="qr chamfer">${qr(ref)}<span>Scan to WhatsApp</span><i>${ref}</i></div>
</section>
<footer class="foot"><span>180 B. G. Bassey Avenue, Ewet Housing Estate, Uyo · Kan Powers Ventures RC 9633953</span><b>With Powers, yes you Kan</b></footer>`;

const check = icon("Check", 3);

// ---------------- Flyers ----------------
const services = [
  ["Zap", "Electrical &amp; Lighting", "Wiring, fault finding, DB and lighting upgrades."],
  ["Gauge", "Generators", "Servicing, repairs, fuel and changeover checks."],
  ["Sun", "Solar &amp; Inverters", "Sizing, mounting, battery integration, audits."],
  ["Snowflake", "Air-Conditioning", "Installation, deep cleaning, gas recharge."],
  ["Hammer", "Metal Fabrication", "Generator houses, cages, gates, railings."],
  ["ClipboardCheck", "Facility Upkeep", "Plumbing, painting, POP and scheduled care."],
];

const plans = [
  ["3-Month", "Quarterly Care", "Baseline", ["Scheduled preventive visits", "Essential diagnostics", "Priority fault response"], false],
  ["6-Month", "Semi-Annual Protection", "Save 5%", ["6 months of routine care", "Priority dispatch", "Preferred repair rates"], false],
  ["12-Month", "Total Peace of Mind", "Save 10% · Best value", ["Year-round servicing", "Top-priority emergencies", "Full facility health audits"], true],
];

const tiers = [
  ["01", "House", "Starter &amp; Residential", "1–2 bed flats and small homes"],
  ["02", "Building2", "Studios &amp; Duplexes", "Studios, offices and standard 4–5 bed duplexes"],
  ["03", "Landmark", "Executive &amp; Commercial", "Executive 4–5 bed duplex + BQ, commercial property"],
];

const flyers = {
  "flyer-1-services": page(
    "Kan Powers — Services flyer",
    "f-4x5",
    "flyer",
    hero({
      img: IMG.field,
      pos: "30% 30%",
      eyebrow: "Uyo · Akwa Ibom",
      headline: "Every system in your building. <em>One team.</em>",
    }) +
      `<section class="block"><div class="svc-grid">${services
        .map(([i, t, d]) => `<div class="svc">${icon(i)}<h3>${t}</h3><p>${d}</p></div>`)
        .join("")}</div></section>` +
      ctaBar("FLY-SVC")
  ),
  "flyer-2-plans": page(
    "Kan Powers — Maintenance plans flyer",
    "f-4x5",
    "flyer",
    hero({
      img: IMG.field,
      pos: "40% 35%",
      eyebrow: "3, 6 &amp; 12-month contracts",
      headline: "Stop waiting for <em>breakdowns.</em>",
      lede: "Put electrical, AC, generator, solar and building upkeep on a schedule.",
    }) +
      `<section class="block"><div class="plans">${plans
        .map(
          ([d, n, tag, feats, best]) =>
            `<div class="plan${best ? " best" : ""}"><span class="tag">${tag}</span><h3>${d}<small>${n}</small></h3><ul>${feats
              .map((f) => `<li>${check}<span>${f}</span></li>`)
              .join("")}</ul></div>`
        )
        .join("")}</div></section>` +
      ctaBar("FLY-PLAN", "Start with a free inspection", "We assess your property, then recommend the right plan.")
  ),
  "flyer-3-tiers": page(
    "Kan Powers — Property tiers flyer",
    "f-4x5",
    "flyer",
    hero({
      img: IMG.panel,
      pos: "50% 22%",
      eyebrow: "Property tiers &amp; payment",
      headline: "Maintenance sized to your <em>property.</em>",
    }) +
      `<section class="block"><div class="tiers">${tiers
        .map(
          ([n, i, t, d]) =>
            `<div class="tier"><div class="num"><small>Tier</small>${n}</div><div><h3>${t}</h3><p>${d}</p></div>${icon(i, 1.75)}</div>`
        )
        .join("")}</div>
      <div class="pay"><span class="label">Pay your way</span><span class="chip">100% upfront</span><span class="chip">70/30 split</span><span class="chip">Quarterly instalments</span></div></section>` +
      ctaBar("FLY-TIER", "Not sure of your tier?", "Book a free inspection and we will tell you, with an itemized quote.")
  ),
};

// ---------------- Ads (1:1 and 9:16) ----------------
const adCta = (label = "Book free inspection") => `
<div class="ad-cta">
  <div class="go">${label} ${icon("ArrowRight", 3)}</div>
  <div class="wa"><small>WhatsApp</small><b>${WHATSAPP}</b></div>
</div>`;
const points = (items) =>
  `<div class="points">${items.map((t) => `<span>${check}${t}</span>`).join("")}</div>`;

const ads = {
  "ad-1-inspection": {
    img: IMG.field, pos: "30% 30%",
    eyebrow: "Uyo · Akwa Ibom",
    headline: "Free property <em>inspection.</em>",
    lede: "Electrical, generator, solar, AC and metalwork. Itemized quote before any work begins.",
    extra: points(["CAC registered", "Itemized quotes", "Flexible payment"]) + adCta(),
  },
  "ad-2-generator": {
    img: IMG.field, pos: "35% 35%",
    eyebrow: "Festive season",
    headline: "Full house. Grid off. <em>Gen ready?</em>",
    lede: "Book generator servicing before the holidays: oil, filters, fuel system and changeover checks.",
    extra: adCta("Book generator service"),
  },
  "ad-3-ac": {
    img: IMG.field, pos: "88% 62%", zoom: 1.7,
    eyebrow: "Dry season",
    headline: "Is your AC ready for the <em>heat?</em>",
    lede: "Deep coil cleaning, gas recharge and cooling diagnostics for homes and offices.",
    extra: adCta("Book AC service"),
  },
  "ad-4-solar": {
    img: IMG.panel, pos: "50% 25%",
    eyebrow: "Solar &amp; inverter",
    headline: "Power that doesn’t wait for <em>NEPA.</em>",
    lede: "Solar and inverter systems sized, installed and health-checked by one accountable team.",
    extra: adCta("Get a free assessment"),
  },
  "ad-5-plans": {
    img: IMG.field, pos: "40% 35%",
    eyebrow: "Maintenance contracts",
    headline: "Stop waiting for <em>breakdowns.</em>",
    lede: "Scheduled preventive care for homes, studios, offices and estates.",
    extra: points(["3-month", "6-month · save 5%", "12-month · save 10%"]) + adCta("Ask about plans"),
  },
};

mkdirSync(join(root, "flyers"), { recursive: true });
mkdirSync(join(root, "ads"), { recursive: true });
for (const [name, html] of Object.entries(flyers)) writeFileSync(join(root, "flyers", `${name}.html`), html);
for (const [name, a] of Object.entries(ads)) {
  for (const fmt of ["1x1", "9x16"]) {
    const slash = `<div class="slash" style="right:${fmt === "1x1" ? 120 : 140}px;top:${fmt === "1x1" ? 150 : 300}px"></div>`;
    writeFileSync(
      join(root, "ads", `${name}-${fmt}.html`),
      page(`Kan Powers — ${name} ${fmt}`, `f-${fmt}`, "ad", hero({ ...a, badge: false, slash }))
    );
  }
}
console.log(`Built ${Object.keys(flyers).length} flyers and ${Object.keys(ads).length * 2} ads.`);
