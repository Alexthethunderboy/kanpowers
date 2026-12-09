# The Kan Powers campaign kit

Internal marketing assets for Kan Powers Property Maintenance Agency. This folder sits outside `public/`, so none of it is served on the website.

## What's here

| Path | What it is |
| --- | --- |
| [`campaign-plan.md`](campaign-plan.md) | The plan: audiences, December–February calendar, channels, paid test rules, **ref codes and links**, weekly review |
| [`copy-bank.md`](copy-bank.md) | Captions, ad text, WhatsApp broadcast and Status copy, Google Business posts, quick replies |
| [`proof-collection.md`](proof-collection.md) | How to collect real job photos, consent and reviews |
| [`tracking-sheet-template.csv`](tracking-sheet-template.csv) | Lead log columns. Fill in a copy outside git. |
| `flyers/` | 3 flyers: `*.png` (4:5 social, 2160×2700) and `*-A5-print.pdf` (A5 with 3 mm bleed) |
| `ads/` | 5 ad concepts, each as `*-1x1.jpg` (feed, 2160×2160) and `*-9x16.jpg` (Story / WhatsApp Status, 2160×3840) |
| `assets/qr/` | WhatsApp QR codes, one ref code per flyer |
| `src/` | Template, build and render scripts |

### Flyers

| File | Message | QR ref |
| --- | --- | --- |
| `flyer-1-services` | Every system in your building. One team. | FLY-SVC |
| `flyer-2-plans` | Stop waiting for breakdowns (3/6/12-month plans) | FLY-PLAN |
| `flyer-3-tiers` | Maintenance sized to your property (tiers + payment) | FLY-TIER |

### Ads

| File | Hook | Landing link |
| --- | --- | --- |
| `ad-1-inspection` | Free property inspection | `/free-inspection` |
| `ad-2-generator` | Full house. Grid off. Gen ready? | `/free-inspection?service=gen` |
| `ad-3-ac` | Is your AC ready for the heat? | `/free-inspection?service=ac` |
| `ad-4-solar` | Power that doesn't wait for NEPA | `/free-inspection?service=solar` |
| `ad-5-plans` | Stop waiting for breakdowns | `/free-inspection?service=contract` |

Add `&ref=CODE` to every link, using the codes in the campaign plan.

## Printing notes

- The PDFs are **154 × 216 mm**: A5 (148 × 210 mm) plus 3 mm bleed on every side. Ask the printer to trim to A5.
- Text stays at least 8 mm inside the trim edge.
- Recommended stock: 150–170 gsm gloss or silk.
- The PDFs are RGB. If the printer needs CMYK, they can convert, so ask for a proof first and check that the gold (#D4A017) doesn't turn muddy.
- **Scan the QR code on the printed proof** before approving the full run.

## Editing and rebuilding

1. Edit the text and data in `src/build.mjs` and the styles in `src/styles.css`.
2. If a QR message changes, rerun `python campaign/src/make_qr.py` (needs `pip install segno`).
3. Rebuild and render (needs Google Chrome and internet access for Google Fonts):

```bash
node campaign/src/build.mjs && campaign/src/render.sh
```

Open any `.html` file in Chrome to preview it. Add `?print` to the URL to preview the A5 print layout.

## Rules

- The photos are AI-generated representative scenes, and every asset carries a "Representative image" note. Keep the note until you replace the photos with real, consented job photos.
- Don't add prices, testimonials, ratings, response times or client logos until the business supplies verifiable versions.
